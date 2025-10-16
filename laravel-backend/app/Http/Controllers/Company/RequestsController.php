<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Request as TrainingRequest;
use Illuminate\Support\Facades\Mail;
use App\Mail\ApplicationStatusMail;

class RequestsController extends Controller
{
    public function index(Request $request)
    {
        $company = \App\Models\Company::where('user_id', $request->user()->id)->first();
        if (!$company) {
            return response()->json([]);
        }

        $applications = \App\Models\Application::whereHas('training_opportunity', function($q) use ($company) {
                $q->where('company_id', $company->id);
            })
            ->with(['student', 'training_opportunity'])
            ->get()
            ->map(function ($app) {
                return [
                    'id' => $app->application_id,
                    'studentId' => $app->student->university_id_number ?? '',
                    'name' => $app->student->User->name ?? '',
                    'email' => $app->student->user->email ?? '',
                    'college' => $app->student->major ?? '',
                    'opportunityTitle' => $app->training_opportunity->title ?? '',
                    'status' => $app->status ?? 'pending',
                ];
            });

        return response()->json($applications);
    }

    public function updateStatus(Request $request, $id)
{
    $request->validate([
        'status' => 'required|in:accepted,rejected,pending'
    ]);

    $application = \App\Models\Application::where('application_id', $id)->firstOrFail();
    $application->status = $request->status;
    $application->save();

    $student = $application->student;
    $user = $student ? $student->user : null;
    $email = $user ? $user->email : null;
    $name = $user ? $user->name : '';

    if ($request->status === 'accepted' && $student) {
        // رفض جميع الطلبات الأخرى لنفس الطالب
        \App\Models\Application::where('student_id', $student->id)
            ->where('application_id', '!=', $id)
            ->update(['status' => 'rejected']);

        // إرسال إيميلات للطلبات المرفوضة الأخرى
        $otherApplications = \App\Models\Application::where('student_id', $student->id)
            ->where('application_id', '!=', $id)
            ->get();

        foreach ($otherApplications as $otherApp) {
            $otherUser = $otherApp->student->user ?? null;
            if ($otherUser && $otherUser->email) {
            Mail::to($otherUser->email)->send(new \App\Mail\ApplicationStatusMail(
                    $otherUser->name,
                    'نأسف، تم رفض طلبك للتدريب لأنك تم قبولك في فرصة أخرى.'
                ));
            }
        }
    }

    if ($email && in_array($request->status, ['accepted', 'rejected'])) {
        $msg = $request->status === 'accepted'
            ? 'تهانينا! تم قبول طلبك للتدريب.'
            : 'نأسف، تم رفض طلبك للتدريب.';
        Mail::to($email)->send(new \App\Mail\ApplicationStatusMail($name, $msg));
    }

    return response()->json([
        'id' => $application->application_id,
        'status' => $application->status,
    ]);
}
}