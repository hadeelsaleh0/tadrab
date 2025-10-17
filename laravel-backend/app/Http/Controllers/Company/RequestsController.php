<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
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

        $applications = \App\Models\Application::whereHas('training_opportunity', function ($q) use ($company) {
            $q->where('company_id', $company->id);
        })
        ->with(['student', 'training_opportunity'])
        ->get()
        ->map(function ($app) {
            return [
                'id' => $app->application_id,
                'studentId' => $app->student->university_id_number ?? '',
                'name' => $app->student->user->name ?? '',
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

        if ($request->status === 'accepted') {
            $studentId = $application->student_id;
            $alreadyAccepted = \App\Models\Application::where('student_id', $studentId)
                ->where('status', 'accepted')
                ->where('application_id', '!=', $id)
                ->exists();

            if ($alreadyAccepted) {
                return response()->json([
                    'error' => 'لا يمكن قبول الطالب في أكثر من فرصة تدريبية.'
                ], 422);
            }
        }

        $application->status = $request->status;
        $application->save();

        $student = $application->student;
        $user = $student ? $student->user : null;
        $email = $user ? $user->email : null;
        $name = $user ? $user->name : '';

        if ($email && in_array($request->status, ['accepted', 'rejected'])) {
            $msg = $request->status == 'accepted'
                ? 'تم قبول طلبك للتدريب.'
                : 'عذراً، تم رفض طلبك للتدريب.';
            Mail::to($email)->send(new ApplicationStatusMail($name, $msg));
        }

        return response()->json([
            'id' => $application->application_id,
            'status' => $application->status,
        ]);
    }
}