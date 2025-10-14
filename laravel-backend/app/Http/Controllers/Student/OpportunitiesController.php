<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\TrainingOpportunity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OpportunitiesController extends Controller
{
    public function getOpportunities(Request $request)
    {
        try {
            $query = TrainingOpportunity::with(['company.user', 'company'])
                ->where('status', 'open');

            if ($request->filled('q')) {
                $q = $request->q;
                $query->where(function($subQuery) use ($q) {
                    $subQuery->where('title', 'LIKE', "%$q%")
                             ->orWhere('description', 'LIKE', "%$q%")
                             ->orWhereHas('company.user', function($q2) use ($q) {
                                 $q2->where('name', 'LIKE', "%$q%");
                             })
                             ->orWhereHas('company', function($q3) use ($q) {
                                 $q3->where('field_of_work', 'LIKE', "%$q%");
                             });
                });
            }

            if ($request->filled('type') && $request->type !== "الكل") {
                $query->where('training_type', $request->type);
            }

            $opportunities = $query->orderBy('created_at', 'desc')->get();

            foreach ($opportunities as $opportunity) {
                if ($opportunity->company && $opportunity->company->image) {
                    $opportunity->company->image_url = asset('storage/' . $opportunity->company->image);
                } else {
                    $opportunity->company->image_url = null;
                }
            }

            return response()->json($opportunities);

        } catch (\Exception $e) {
            Log::error('Error fetching opportunities: ' . $e->getMessage());
            return response()->json([
                'error' => 'حدث خطأ أثناء جلب الفرص'
            ], 500);
        }
    }

    public function getApplicationStatus(Request $request)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json(['applications' => []], 200);
            }

            $applications = DB::table('applications')
                ->where('student_id', $studentId)
                ->select('opportunity_id', 'status', 'applied_at')
                ->get()
                ->keyBy('opportunity_id');

            return response()->json(['applications' => $applications], 200);

        } catch (\Exception $e) {
            Log::error('Error getting application status: ' . $e->getMessage());
            return response()->json(['applications' => []], 200);
        }
    }

    public function apply(Request $request)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json(['message' => 'يرجى تسجيل الدخول أولاً'], 401);
            }

            $validated = $request->validate([
                'opportunity_id' => 'required|integer|min:1',
            ]);

            $opportunityId = $validated['opportunity_id'];
            
            $opportunity = TrainingOpportunity::where('opportunity_id', $opportunityId)
                ->where('status', 'open')
                ->first();

            if (!$opportunity) {
                return response()->json(['message' => 'الفرصة المطلوبة غير موجودة أو غير متاحة للتقديم'], 404);
            }

            DB::beginTransaction();
            
            try {
                $existingApplication = DB::table('applications')
                    ->where('student_id', $studentId)
                    ->where('opportunity_id', $opportunityId)
                    ->lockForUpdate()
                    ->first();

                if ($existingApplication) {
                    DB::rollBack();
                    return response()->json([
                        'message' => 'لقد سبق وأن قدمت على هذه الفرصة من قبل'
                    ], 400);
                }

                DB::table('applications')->insert([
                    'opportunity_id' => $opportunityId,
                    'student_id' => $studentId,
                    'applied_at' => now(),
                    'status' => 'pending',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                
                DB::commit();

                $opportunity->load('company.user');
                
                return response()->json([
                    'success' => true,
                    'message' => 'تم إرسال طلبك بنجاح! سيتم مراجعته من قبل الشركة.',
                    'opportunity_title' => $opportunity->title,
                    'company_name' => $opportunity->company->user->name ?? 'الشركة',
                    'status' => 'pending',
                    'applied_at' => now()->toISOString()
                ], 201);
                
            } catch (\Exception $e) {
                DB::rollBack();
                throw $e;
            }

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'بيانات غير صحيحة',
                'errors' => $e->errors()
            ], 422);
            
        } catch (\Exception $e) {
            Log::error('Application error: ' . $e->getMessage());
            return response()->json([
                'message' => 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.'
            ], 500);
        }
    }
}

