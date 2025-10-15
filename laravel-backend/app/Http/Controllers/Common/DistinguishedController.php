<?php
namespace App\Http\Controllers\Common;

use App\Http\Controllers\Controller;
use App\Models\evaluation;
use Illuminate\Http\Request;

class DistinguishedController extends Controller
{
    public function index()
    {
        $evaluations = \App\Models\evaluation::with([
            'student.user',
            'application.training_opportunity.company.user'
        ])
        ->where('rating', '>=', 4)
        ->orderByDesc('rating')
        ->get();

        $distinguished = $evaluations->map(function($eval) {
            $student = $eval->student;
            $user = $student ? $student->user : null;

            return [
                'id' => $student->id,
                'studentName' => $user->name ?? '',
                'email' => $user->email ?? '',
                'major' => $student->major ?? '',
                'faculty' => $student->faculty ?? '',
                'university_id_number' => $student->university_id_number ?? '',
                'phone' => $student->phone ?? '',
                'gpa' => $student->gpa ?? '',
                'cv' => $student->cv ?? null,
                'opportunityTitle' => $eval->application->training_opportunity->title ?? '',
                'trainingType' => $eval->application->training_opportunity->training_type ?? '',
                'companyName' => $eval->application->training_opportunity->company->user->name ?? '',
                'studentImg' => null, // بدون صورة
                'studentImgUrl' => null, // بدون صورة
                'cvUrl' => $student->cv && \Storage::disk('public')->exists($student->cv)
                    ? asset('storage/' . $student->cv) 
                    : null,
                'rating' => $eval->rating,
                'feedback' => $eval->feedback,
                'evaluation_date' => $eval->evaluation_date,
            ];
        });

        return response()->json($distinguished);
    }

    public function getStudentProfile($studentId)
    {
        try {
            $student = \App\Models\Student::with('user')
                ->where('id', $studentId)
                ->first();

            if (!$student) {
                return response()->json(['error' => 'الطالب غير موجود'], 404);
            }

            $user = $student->user;

            return response()->json([
                'id' => $student->id,
                'name' => $user->name ?? '',
                'email' => $user->email ?? '',
                'university_id_number' => $student->university_id_number ?? '',
                'major' => $student->major ?? '',
                'faculty' => $student->faculty ?? '',
                'phone' => $student->phone ?? '',
                'gpa' => $student->gpa ?? '',
                'profile_image' => null, 
                'profile_image_url' => null, 
                'cv' => $student->cv ?? null,
                'cv_url' => $student->cv && \Storage::disk('public')->exists($student->cv)
                    ? asset('storage/' . $student->cv) 
                    : null,
                'created_at' => $student->created_at,
            ]);

        } catch (\Exception $e) {
            \Log::error('Error fetching student profile: ' . $e->getMessage(), [
                'student_id' => $studentId,
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'error' => 'حدث خطأ في جلب بيانات الطالب',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function downloadCV($studentId)
    {
        try {
            $student = \App\Models\Student::find($studentId);

            if (!$student) {
                return response()->json(['error' => 'الطالب غير موجود'], 404);
            }

            if (!$student->cv) {
                return response()->json(['error' => 'السيرة الذاتية غير موجودة'], 404);
            }

            $filePath = $student->cv;
            
            if (!\Storage::disk('public')->exists($filePath)) {
                return response()->json(['error' => 'ملف السيرة الذاتية غير موجود'], 404);
            }

            $fileName = 'CV_' . str_replace(' ', '_', $student->user->name ?? 'student') . '_' . date('Y-m-d') . '.pdf';

            return \Storage::disk('public')->download($filePath, $fileName);

        } catch (\Exception $e) {
            \Log::error('Error downloading CV: ' . $e->getMessage(), [
                'student_id' => $studentId
            ]);

            return response()->json([
                'error' => 'حدث خطأ في تحميل السيرة الذاتية'
            ], 500);
        }
    }
}