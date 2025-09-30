<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Application; 

class TraineesController extends Controller
{
    public function index(Request $request)
    {
        $company = \App\Models\Company::where('user_id', auth()->id())->first();

        if (!$company) {
            return response()->json([], 200); 
        }

        $applications = \App\Models\Application::whereHas('training_opportunity', function($query) use ($company) {
                $query->where('company_id', $company->id);
            })
            ->where('status', 'Accepted')
            ->with(['student.user', 'training_opportunity'])
            ->get();

        $trainees = $applications->map(function($app) {
            $evaluation = $app->evaluation()->latest()->first(); 
            return [
                'id' => $app->application_id,
                'opportunityTitle' => $app->training_opportunity->title ?? '',
                'student' => $app->student,
                'studentName' => $app->student->user->name ?? '',
                'major' => $app->student->major ?? '',
                'university_id_number' => $app->student->university_id_number ?? '',
                'email' => $app->student->user->email ?? '',
                'opportunity_id' => $app->training_opportunity->opportunity_id ?? '',
                'training_opportunity_id' => $app->training_opportunity->opportunity_id ?? '',
                'hasEvaluation' => $evaluation ? true : false,
                'evaluation' => $evaluation, 
            ];
        });

        return response()->json($trainees);
    }
}