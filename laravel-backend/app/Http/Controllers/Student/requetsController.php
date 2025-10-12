<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\Request;

class requetsController extends Controller
{
    public function getApplications(Request $request)
{
     $studentId = $request->query('student_id'); 

        if (!$studentId) {
            return response()->json([
                'error' => 'Student ID is required.'
            ], 400);
        }


        $applications = Application::with(['opportunity.company.user'])
            ->where('student_id', $studentId)
            ->orderBy('created_at', 'desc')
            ->get();

       
        return response()->json($applications);
}
}
