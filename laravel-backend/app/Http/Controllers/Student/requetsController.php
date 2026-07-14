<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\TrainingReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class requetsController extends Controller
{
    public function getApplications(Request $request)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                Log::warning('Unauthenticated request to get applications');
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً',
                    'applications' => []
                ], 401);
            }

            Log::info('Fetching applications for student', ['student_id' => $studentId]);

            $applications = DB::table('applications')
                ->join('training_opportunities', 'applications.opportunity_id', '=', 'training_opportunities.opportunity_id')
                ->join('companies', 'training_opportunities.company_id', '=', 'companies.id')
                ->join('users', 'companies.user_id', '=', 'users.id')
                ->leftJoin('training_reports', function($join) {
                    $join->on('training_reports.application_id', '=', 'applications.application_id')
                    // لتجاهل التقارير المحذوفة منطقيًا.
                         ->whereNull('training_reports.deleted_at'); 
                })
                ->leftJoin('evaluations', function($join) {
                    $join->on('evaluations.application_id', '=', 'applications.application_id')
                         ->whereNull('evaluations.deleted_at');
                })
                ->where('applications.student_id', $studentId)
                ->whereNull('applications.deleted_at') 
                ->select([
                    'applications.application_id as application_id',
                    'applications.student_id',
                    'applications.opportunity_id',
                    'applications.status',
                    'applications.applied_at',
                    'applications.created_at as application_created_at',
                    'applications.updated_at as application_updated_at',
                    
                    'training_opportunities.title as opportunity_title',
                    'training_opportunities.description as opportunity_description',
                    'training_opportunities.start_date',
                    'training_opportunities.end_date',
                    'training_opportunities.training_type',
                    
                    'companies.field_of_work',
                    'companies.image as company_image',
                    'users.name as company_name',
                    'users.email as company_email',
                    
                    'training_reports.report_id as report_id',
                    'training_reports.student_report',
                    'training_reports.company_letter',
                    'training_reports.university_status',
                    'training_reports.last_updated as report_last_updated',
                    'training_reports.created_at as report_created_at',
                    
                    'evaluations.certificate_path',
                    'evaluations.created_at as evaluation_created_at'
                ])
                ->orderBy('applications.applied_at', 'desc')
                ->get();

            Log::info('Applications fetched successfully', [
                'student_id' => $studentId,
                //تسجيل عدد الطلبات المسترجعة
                'applications_count' => $applications->count()
            ]);

            $formattedApplications = $applications->map(function ($app) {
                $certificatePath = $app->certificate_path;
                $hasLetter = !empty($certificatePath) && Storage::disk('public')->exists($certificatePath);
                $fileUrl = $hasLetter ? asset('storage/' . $certificatePath) : null;

                return [
                    'id' => $app->opportunity_id, 
                    'application_id' => $app->application_id,
                    'student_id' => $app->student_id,
                    'opportunity_id' => $app->opportunity_id,
                    'status' => $app->status,
                    'applied_at' => $app->applied_at,
                    'created_at' => $app->application_created_at,
                    'updated_at' => $app->application_updated_at,
                    
                    'opportunity' => [
                        'title' => $app->opportunity_title,
                        'description' => $app->opportunity_description,
                        'start_date' => $app->start_date,
                        'end_date' => $app->end_date,
                        'training_type' => $app->training_type,
                        
                        'company' => [
                            'field_of_work' => $app->field_of_work,
                            'image' => $app->company_image,
                            'image_url' => $app->company_image ? asset('storage/' . $app->company_image) : null,
                            
                            'user' => [
                                'name' => $app->company_name,
                                'email' => $app->company_email
                            ]
                        ]
                    ],
                    
                    'report' => [
                        'report_id' => $app->report_id,
                        'student_report' => $app->student_report,
                        'report_url' => $app->student_report ? asset('storage/reports/' . $app->student_report) : null,
                        'company_letter' => $app->company_letter,
                        'company_letter_url' => $app->company_letter ? asset('storage/letters/' . $app->company_letter) : null,
                        'university_status' => $app->university_status,
                        'uploaded_at' => $app->report_created_at,
                        'last_updated' => $app->report_last_updated,
                        'has_report' => !empty($app->student_report),
                        'has_company_letter' => !empty($app->company_letter)
                    ],
                    
                    'training_letter' => [
                        'file_name' => $hasLetter ? basename($certificatePath) : null,
                        'file_url' => $fileUrl,
                        'has_letter' => $hasLetter,
                        'created_at' => $app->evaluation_created_at
                    ]
                ];
            });

            return response()->json($formattedApplications, 200);

        } catch (\Exception $e) {
            Log::error('Error fetching student applications', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'student_id' => auth()->id() ?? 'not authenticated',
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'error' => 'حدث خطأ أثناء جلب الطلبات',
                'applications' => [],
                'debug_message' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    public function uploadReport(Request $request)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            $validated = $request->validate([
                'opportunity_id' => 'required|integer',
                'report_file' => 'required|file|mimes:pdf,doc,docx|max:10240',
            ], [
                'report_file.required' => 'يرجى اختيار ملف التقرير',
                'report_file.mimes' => 'يجب أن يكون الملف من نوع PDF أو Word',
                'report_file.max' => 'حجم الملف يجب أن يكون أقل من 10 ميجابايت',
                'opportunity_id.required' => 'معرف الفرصة مطلوب'
            ]);

            $opportunityId = $validated['opportunity_id'];

            Log::info('Report upload attempt', [
                'student_id' => $studentId,
                'opportunity_id' => $opportunityId
            ]);

            $application = DB::table('applications')
                ->where('student_id', $studentId)
                ->where('opportunity_id', $opportunityId)
                ->where('status', 'accepted')
                ->whereNull('deleted_at')
                ->first();

            if (!$application) {
                return response()->json([
                    'error' => 'لا يمكنك رفع تقرير لهذه الفرصة. يجب أن تكون مقبولاً في التدريب أولاً.'
                ], 403);
            }

            DB::beginTransaction();

            try {
                $file = $request->file('report_file');
                $extension = $file->getClientOriginalExtension();
                
                $fileName = 'student_' . $studentId . '_app_' . $application->application_id . '_' . time() . '.' . $extension;
                
                if (!Storage::disk('public')->exists('reports')) {
                    Storage::disk('public')->makeDirectory('reports');
                }
                
                $filePath = $file->storeAs('reports', $fileName, 'public');

                if (!$filePath) {
                    throw new \Exception('فشل في رفع الملف');
                }

                $existingReport = DB::table('training_reports')
                    ->where('application_id', $application->application_id)
                    ->first();

                if ($existingReport) {
                    if ($existingReport->student_report && Storage::disk('public')->exists('reports/' . $existingReport->student_report)) {
                        Storage::disk('public')->delete('reports/' . $existingReport->student_report);
                    }

                    DB::table('training_reports')
                        ->where('application_id', $application->application_id)
                        ->update([
                            'student_report' => $fileName,
                            'last_updated' => now(),
                            'updated_at' => now()
                        ]);

                    $reportId = $existingReport->report_id;

                } else {
                    $reportId = DB::table('training_reports')->insertGetId([
                        'application_id' => $application->application_id,
                        'student_report' => $fileName,
                        'university_status' => 'pending',
                        'last_updated' => now(),
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                }

                DB::commit();

                Log::info('Report uploaded successfully', [
                    'student_id' => $studentId,
                    'application_id' => $application->application_id,
                    'report_id' => $reportId,
                    'file_name' => $fileName
                ]);

                return response()->json([
                    'success' => true,
                    'message' => 'تم رفع التقرير بنجاح!',
                    'file_name' => $fileName,
                    'file_url' => asset('storage/reports/' . $fileName),
                    'uploaded_at' => now()->toISOString(),
                    'last_updated' => now()->toISOString()
                ], 200);

            } catch (\Exception $e) {
                DB::rollBack();
                
                if (isset($fileName) && Storage::disk('public')->exists('reports/' . $fileName)) {
                    Storage::disk('public')->delete('reports/' . $fileName);
                }
                
                throw $e;
            }

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'error' => 'بيانات غير صحيحة',
                'validation_errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            Log::error('Error uploading report', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'student_id' => $studentId ?? 'unknown'
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء رفع التقرير: ' . $e->getMessage()
            ], 500);
        }
    }

    public function downloadReport($opportunityId)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            $application = DB::table('applications')
                ->where('student_id', $studentId)
                ->where('opportunity_id', $opportunityId)
                ->whereNull('deleted_at')
                ->first();

            if (!$application) {
                return response()->json([
                    'error' => 'الطلب غير موجود'
                ], 404);
            }

            $report = DB::table('training_reports')
                ->where('application_id', $application->application_id)
                ->first();

            if (!$report || !$report->student_report) {
                return response()->json([
                    'error' => 'لا يوجد تقرير لهذه الفرصة'
                ], 404);
            }

            $filePath = 'reports/' . $report->student_report;

            if (!Storage::disk('public')->exists($filePath)) {
                return response()->json([
                    'error' => 'ملف التقرير غير موجود'
                ], 404);
            }

            return Storage::disk('public')->download($filePath, 'training_report_' . $opportunityId . '.' . pathinfo($report->student_report, PATHINFO_EXTENSION));

        } catch (\Exception $e) {
            Log::error('Error downloading report', [
                'message' => $e->getMessage(),
                'student_id' => $studentId ?? 'unknown',
                'opportunity_id' => $opportunityId
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء تحميل التقرير'
            ], 500);
        }
    }

    public function downloadCompanyLetter($opportunityId)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            $application = DB::table('applications')
                ->where('student_id', $studentId)
                ->where('opportunity_id', $opportunityId)
                ->whereNull('deleted_at')
                ->first();

            if (!$application) {
                return response()->json([
                    'error' => 'الطلب غير موجود'
                ], 404);
            }

            $report = DB::table('training_reports')
                ->where('application_id', $application->application_id)
                ->first();

            if (!$report || !$report->company_letter) {
                return response()->json([
                    'error' => 'لا يوجد خطاب شركة لهذه الفرصة'
                ], 404);
            }

            $filePath = 'letters/' . $report->company_letter;

            if (!Storage::disk('public')->exists($filePath)) {
                return response()->json([
                    'error' => 'ملف خطاب الشركة غير موجود'
                ], 404);
            }

            return Storage::disk('public')->download($filePath, 'company_letter_' . $opportunityId . '.' . pathinfo($report->company_letter, PATHINFO_EXTENSION));

        } catch (\Exception $e) {
            Log::error('Error downloading company letter', [
                'message' => $e->getMessage(),
                'student_id' => $studentId ?? 'unknown',
                'opportunity_id' => $opportunityId
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء تحميل خطاب الشركة'
            ], 500);
        }
    }

    public function downloadTrainingLetter($opportunityId)
    {
        try {
            $studentId = auth()->id();
            
            if (!$studentId) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            Log::info('Downloading training certificate', [
                'student_id' => $studentId,
                'opportunity_id' => $opportunityId
            ]);

            $application = DB::table('applications')
                ->where('student_id', $studentId)
                ->where('opportunity_id', $opportunityId)
                ->whereNull('deleted_at')
                ->first();

            if (!$application) {
                return response()->json([
                    'error' => 'الطلب غير موجود'
                ], 404);
            }

            $evaluation = DB::table('evaluations')
                ->where('application_id', $application->application_id)
                ->whereNotNull('certificate_path')
                ->whereNull('deleted_at')
                ->first();

            if (!$evaluation || !$evaluation->certificate_path) {
                return response()->json([
                    'error' => 'لا توجد شهادة تدريب متاحة لهذه الفرصة'
                ], 404);
            }

            $filePath = $evaluation->certificate_path;

            if (!Storage::disk('public')->exists($filePath)) {
                Log::warning('Training certificate file not found', [
                    'file_path' => $filePath,
                    'opportunity_id' => $opportunityId
                ]);
                
                return response()->json([
                    'error' => 'ملف شهادة التدريب غير موجود'
                ], 404);
            }

            Log::info('Training certificate download successful', [
                'student_id' => $studentId,
                'opportunity_id' => $opportunityId,
                'file_name' => basename($evaluation->certificate_path)
            ]);

            return Storage::disk('public')->download(
                $filePath, 
                'training_certificate_' . $opportunityId . '.' . pathinfo($evaluation->certificate_path, PATHINFO_EXTENSION)
            );

        } catch (\Exception $e) {
            Log::error('Error downloading training certificate', [
                'message' => $e->getMessage(),
                'student_id' => $studentId ?? 'unknown',
                'opportunity_id' => $opportunityId,
                'file' => $e->getFile(),
                'line' => $e->getLine()
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء تحميل شهادة التدريب'
            ], 500);
        }
    }
}