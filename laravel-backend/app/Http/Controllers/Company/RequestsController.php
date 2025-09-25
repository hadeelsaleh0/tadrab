<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Request as TrainingRequest;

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
                    // 'id' => $app->id,
                    'studentId' => $app->student->university_id_number ?? '',
                    'name' => $app->student->User->name ?? '',
                    'email' => $app->student->user->email ?? '',
                    'college' => $app->student->major ?? '',
                    'opportunityTitle' => $app->training_opportunity->title ?? '',
                ];
            });

        return response()->json($applications);
    }
}