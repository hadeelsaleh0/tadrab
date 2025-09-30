<?php
namespace App\Http\Controllers\Company;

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
            return [
                'studentName' => $eval->student->user->name ?? '',
                'email' => $eval->student->user->email ?? '',
                'major' => $eval->student->major ?? '',
                'university_id_number' => $eval->student->university_id_number ?? '',
                'opportunityTitle' => $eval->application->training_opportunity->title ?? '',
                'trainingType' => $eval->application->training_opportunity->training_type ?? '',
                'companyName' => $eval->application->training_opportunity->company->user->name ?? '',
                'studentImg' => $eval->student->user->profile_image ?? '',
                'rating' => $eval->rating,
                'feedback' => $eval->feedback,
            ];
        });

        return response()->json($distinguished);
    }
}