<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Request as TrainingRequest;
use Illuminate\Support\Facades\Mail;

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
                    'id' => $app->id,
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

        $application = \App\Models\Application::findOrFail($id);
        $application->status = $request->status;
        $application->save();

        // إرسال الإيميل
        $studentEmail = $application->student->user->email ?? null;
        if ($studentEmail) {
            $subject = $request->status === 'accepted' ? 'تم قبول طلبك' : ($request->status === 'rejected' ? 'تم رفض طلبك' : 'تحديث حالة طلبك');
            $message = $request->status === 'accepted'
                ? 'تهانينا! تم قبول طلبك في التدريب.'
                : ($request->status === 'rejected'
                    ? 'نأسف، تم رفض طلبك في التدريب.'
                    : 'تم تحديث حالة طلبك.');

            Mail::raw($message, function ($mail) use ($studentEmail, $subject) {
                $mail->to($studentEmail)
                    ->subject($subject);
            });
        }

        return response()->json([
            'id' => $application->id,
            'status' => $application->status,
        ]);
    }
}