<?php
// filepath: n:\Graduation\Tadrab\laravel-backend\app\Http\Controllers\University\UniversityRequestController.php
namespace App\Http\Controllers\University;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Mail;
use App\Mail\UniversityStatusMail;

class UniversityRequestController extends Controller
{
    public function index()
    {
        try {
            $requestsWithReports = DB::table('applications')
                ->join('students', 'applications.student_id', '=', 'students.id')
                ->join('users', 'students.user_id', '=', 'users.id')
                ->join('training_opportunities', 'applications.opportunity_id', '=', 'training_opportunities.opportunity_id')
                ->join('companies', 'training_opportunities.company_id', '=', 'companies.id')
                ->join('users as company_users', 'companies.user_id', '=', 'company_users.id')
                ->leftJoin('training_reports', function($join) {
                    $join->on('applications.application_id', '=', 'training_reports.application_id')
                         ->whereNull('training_reports.deleted_at');
                })
                ->leftJoin('evaluations', function($join) {
                    $join->on('evaluations.application_id', '=', 'applications.application_id')
                         ->whereNull('evaluations.deleted_at');
                })
                ->select(
                    'applications.application_id',
                    'applications.status as application_status',
                    'applications.applied_at',
                    'users.name as studentName',
                    'students.university_id_number',
                    'students.major',
                    'students.faculty',
                    'training_opportunities.title as opportunityTitle',
                    'company_users.name as companyName',
                    'companies.field_of_work',
                    'training_reports.student_report',
                    'training_reports.company_letter', 
                    'evaluations.certificate_path', 
                    'training_reports.university_status'
                )
                ->where('applications.status', 'accepted')
                ->where(function($query) {
                    $query->whereNotNull('training_reports.student_report')
                          ->orWhereNotNull('training_reports.company_letter')
                          ->orWhereNotNull('evaluations.certificate_path');
                })
                ->whereNull('applications.deleted_at')
                ->orderBy('applications.applied_at', 'desc')
                ->get();

            $formattedResults = $requestsWithReports->map(function($item) {
                $statusMapping = [
                    'Pending' => 'قيد المراجعة',
                    'Approved' => 'مقبولة',
                    'Rejected' => 'مرفوضة'
                ];
                
                $item->university_status = isset($item->university_status) 
                    ? ($statusMapping[$item->university_status] ?? 'قيد المراجعة')
                    : 'قيد المراجعة';
                    
                return $item;
            });

            \Log::info('University requests fetched', [
                'total_requests' => $formattedResults->count()
            ]);

            return response()->json($formattedResults);

        } catch (\Exception $e) {
            \Log::error('University Requests Error: ' . $e->getMessage(), [
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'error' => 'حدث خطأ في جلب البيانات',
                'message' => $e->getMessage(),
                'debug' => config('app.debug') ? $e->getTraceAsString() : null
            ], 500);
        }
    }

    public function downloadFile($type, $applicationId)
    {
        try {
            \Log::info('Download request:', [
                'type' => $type,
                'application_id' => $applicationId
            ]);

            if ($type === 'report') {
                $report = DB::table('training_reports')
                    ->join('applications', 'training_reports.application_id', '=', 'applications.application_id')
                    ->join('students', 'applications.student_id', '=', 'students.id')
                    ->join('users', 'students.user_id', '=', 'users.id')
                    ->select(
                        'training_reports.student_report',
                        'users.name as student_name'
                    )
                    ->where('training_reports.application_id', $applicationId)
                    ->whereNull('training_reports.deleted_at')
                    ->first();

                if (!$report || !$report->student_report) {
                    return response()->json(['error' => 'تقرير الطالب غير موجود'], 404);
                }

                $fileName = $report->student_report;
                $filePath = 'reports/' . $fileName;
                $displayName = 'تقرير_' . str_replace(' ', '_', $report->student_name) . '_' . date('Y-m-d') . '.pdf';

            } elseif ($type === 'letter') {
                $evaluation = DB::table('evaluations')
                    ->join('applications', 'evaluations.application_id', '=', 'applications.application_id')
                    ->join('students', 'applications.student_id', '=', 'students.id')
                    ->join('users', 'students.user_id', '=', 'users.id')
                    ->select(
                        'evaluations.certificate_path',
                        'users.name as student_name'
                    )
                    ->where('evaluations.application_id', $applicationId)
                    ->whereNull('evaluations.deleted_at')
                    ->first();

                if (!$evaluation || !$evaluation->certificate_path) {
                    return response()->json(['error' => 'شهادة التدريب غير موجودة'], 404);
                }

                $fileName = $evaluation->certificate_path;
                $filePath = $fileName;
                $displayName = 'شهادة_تدريب_' . str_replace(' ', '_', $evaluation->student_name) . '_' . date('Y-m-d') . '.pdf';

            } else {
                return response()->json(['error' => 'نوع الملف غير صحيح'], 400);
            }

            \Log::info('File paths:', [
                'fileName' => $fileName,
                'filePath' => $filePath,
                'displayName' => $displayName
            ]);

            if (!Storage::disk('public')->exists($filePath)) {
                \Log::warning('File not found in storage', [
                    'file_path' => $filePath,
                    'storage_path' => Storage::disk('public')->path($filePath)
                ]);
                
                return response()->json([
                    'error' => 'الملف غير موجود في الخادم',
                    'file_path' => $filePath,
                    'debug' => config('app.debug') ? Storage::disk('public')->path($filePath) : null
                ], 404);
            }

            \Log::info('File found, starting download', ['file_path' => $filePath]);

            return Storage::disk('public')->download($filePath, $displayName);

        } catch (\Exception $e) {
            \Log::error('File download error: ' . $e->getMessage(), [
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString(),
                'application_id' => $applicationId,
                'type' => $type
            ]);
            
            return response()->json([
                'error' => 'فشل في تحميل الملف: ' . $e->getMessage(),
                'debug' => config('app.debug') ? $e->getTraceAsString() : null
            ], 500);
        }
    }

    public function updateStatus(Request $request, $id)
    {
        try {
            \Log::info('Update Status Request:', [
                'application_id' => $id,
                'new_status' => $request->input('university_status')
            ]);

            $validated = $request->validate([
                'university_status' => 'required|string|in:قيد المراجعة,مقبولة,مرفوضة'
            ]);

            $statusMapping = [
                'قيد المراجعة' => 'Pending',
                'مقبولة' => 'Approved', 
                'مرفوضة' => 'Rejected'
            ];

            $englishStatus = $statusMapping[$validated['university_status']] ?? 'Pending';

            $existingReport = DB::table('training_reports')
                ->where('application_id', $id)
                ->first();

            if (!$existingReport) {
                $reportId = DB::table('training_reports')->insertGetId([
                    'application_id' => $id,
                    'university_status' => $englishStatus,
                    'last_updated' => now(),
                    'created_at' => now(),
                    'updated_at' => now()
                ]);
                
                \Log::info('Created new training report record', [
                    'application_id' => $id,
                    'report_id' => $reportId
                ]);
            } else {
                $updated = DB::table('training_reports')
                    ->where('application_id', $id)
                    ->update([
                        'university_status' => $englishStatus,
                        'last_updated' => now(),
                        'updated_at' => now()
                    ]);

                \Log::info('Updated existing training report', [
                    'application_id' => $id,
                    'rows_affected' => $updated
                ]);
            }

            $studentData = DB::table('applications')
                ->join('students', 'applications.student_id', '=', 'students.id')
                ->join('users', 'students.user_id', '=', 'users.id')
                ->select(
                    'users.name as student_name',
                    'users.email as student_email'
                )
                ->where('applications.application_id', $id)
                ->first();

            if ($studentData) {
                $this->sendStatusUpdateEmail(
                    $studentData->student_email,
                    $studentData->student_name,
                    $validated['university_status']
                );
            }

            return response()->json([
                'success' => true,
                'message' => 'تم تحديث الحالة بنجاح',
                'new_status' => $validated['university_status'],
                'saved_status' => $englishStatus
            ]);

        } catch (\Exception $e) {
            \Log::error('Update Status Error:', [
                'message' => $e->getMessage(),
                'line' => $e->getLine(),
                'file' => $e->getFile(),
                'application_id' => $id
            ]);
            return response()->json([
                'error' => 'حدث خطأ في تحديث الحالة', 
                'debug' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    private function sendStatusUpdateEmail($email, $studentName, $status)
    {
        try {
            if (!$email) {
                \Log::warning('No email provided for status update');
                return;
            }

            $messages = [
                'مقبولة' => 'تم قبول طلبك للتدريب من قِبل الجامعة.',
                'مرفوضة' => 'تم رفض طلبك للتدريب من قِبل الجامعة.',
                'قيد المراجعة' => 'طلبك للتدريب قيد المراجعة من قِبل الجامعة.'
            ];

            $messageText = $messages[$status] ?? 'تم تحديث حالة طلب التدريب الخاص بك.';

            \Log::info('Sending email:', [
                'email' => $email,
                'student_name' => $studentName,
                'status' => $status,
                'message' => $messageText
            ]);

            Mail::to($email)->send(new UniversityStatusMail(
                $studentName,
                $messageText,
                $status
            ));

            \Log::info('Email sent successfully');

        } catch (\Exception $e) {
            \Log::error('Failed to send email:', [
                'error' => $e->getMessage(),
                'email' => $email,
                'student_name' => $studentName
            ]);
        }
    }
}