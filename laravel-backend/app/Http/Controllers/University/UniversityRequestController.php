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
                ->join('training_reports', 'applications.application_id', '=', 'training_reports.application_id')
                ->select(
                    'applications.application_id',
                    'applications.status as application_status',
                    'applications.applied_at',
                    'users.name as studentName',
                    'students.university_id_number',
                    'students.major',
                    'students.faculty',
                    'training_opportunities.title as opportunityTitle',
                    'companies.field_of_work as companyName',
                    'training_reports.student_report',
                    'training_reports.company_letter',
                    'training_reports.university_status'
                )
                ->whereNotNull('training_reports.student_report')
                ->whereNotNull('training_reports.company_letter')
                ->whereNull('applications.deleted_at')
                ->orderBy('applications.applied_at', 'desc')
                ->get();

            $formattedResults = $requestsWithReports->map(function($item) {
                $statusMapping = [
                    'Pending' => 'قيد المراجعة',
                    'Approved' => 'مقبولة',
                    'Rejected' => 'مرفوضة'
                ];
                
                $item->university_status = $statusMapping[$item->university_status] ?? 'قيد المراجعة';
                return $item;
            });

            return response()->json($formattedResults);

        } catch (\Exception $e) {
            \Log::error('University Requests Error: ' . $e->getMessage());
            
            return response()->json([
                'error' => 'حدث خطأ في جلب البيانات',
                'message' => $e->getMessage()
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

            $studentData = DB::table('training_reports')
                ->join('applications', 'training_reports.application_id', '=', 'applications.application_id')
                ->join('students', 'applications.student_id', '=', 'students.id')
                ->join('users', 'students.user_id', '=', 'users.id')
                ->select(
                    'users.name as student_name',
                    'users.email as student_email',
                    'training_reports.university_status as current_status'
                )
                ->where('training_reports.application_id', $id)
                ->first();

            if (!$studentData) {
                \Log::error('Application not found:', ['application_id' => $id]);
                return response()->json(['error' => 'الطلب غير موجود'], 404);
            }

            \Log::info('Found student data:', ['student_data' => $studentData]);

            $updated = DB::table('training_reports')
                ->where('application_id', $id)
                ->update([
                    'university_status' => $englishStatus,
                    'last_updated' => now(),
                    'updated_at' => now()
                ]);

            \Log::info('Update result:', ['rows_affected' => $updated]);

            if ($updated) {
                $this->sendStatusUpdateEmail(
                    $studentData->student_email,
                    $studentData->student_name,
                    $validated['university_status']
                );

                return response()->json([
                    'success' => true,
                    'message' => 'تم تحديث الحالة بنجاح',
                    'new_status' => $validated['university_status'],
                    'saved_status' => $englishStatus
                ]);
            } else {
                \Log::error('No rows were updated');
                return response()->json(['error' => 'لم يتم تحديث أي صف'], 500);
            }

        } catch (\Exception $e) {
            \Log::error('Update Status Error:', [
                'message' => $e->getMessage(),
                'line' => $e->getLine(),
                'file' => $e->getFile()
            ]);
            return response()->json([
                'error' => 'حدث خطأ في تحديث الحالة', 
                'debug' => $e->getMessage()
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

    public function downloadFile($type, $applicationId)
    {
        try {
            $report = DB::table('training_reports')
                ->join('applications', 'training_reports.application_id', '=', 'applications.application_id')
                ->join('students', 'applications.student_id', '=', 'students.id')
                ->join('users', 'students.user_id', '=', 'users.id')
                ->select(
                    'training_reports.student_report',
                    'training_reports.company_letter',
                    'users.name as student_name'
                )
                ->where('training_reports.application_id', $applicationId)
                ->first();

            if (!$report) {
                return response()->json(['error' => 'الطلب غير موجود'], 404);
            }

            $filePath = '';
            $displayName = '';
            
            if ($type === 'report') {
                $filePath = $report->student_report;
                $displayName = 'تقرير_' . str_replace(' ', '_', $report->student_name) . '_' . date('Y-m-d') . '.pdf';
            } elseif ($type === 'letter') {
                $filePath = $report->company_letter;
                $displayName = 'خطاب_تدريب_' . str_replace(' ', '_', $report->student_name) . '_' . date('Y-m-d') . '.pdf';
            } else {
                return response()->json(['error' => 'نوع الملف غير صحيح'], 400);
            }

            if (!$filePath) {
                return response()->json(['error' => 'الملف غير موجود في قاعدة البيانات'], 404);
            }

            $fullPath = storage_path('app/public/' . $filePath);
            
            if (!file_exists($fullPath)) {
                return response()->json(['error' => 'الملف غير موجود في الخادم: ' . $filePath], 404);
            }

            return response()->download($fullPath, $displayName, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'attachment; filename="' . $displayName . '"'
            ]);

        } catch (\Exception $e) {
            \Log::error('File download error: ' . $e->getMessage());
            return response()->json(['error' => 'فشل في تحميل الملف: ' . $e->getMessage()], 500);
        }
    }
}