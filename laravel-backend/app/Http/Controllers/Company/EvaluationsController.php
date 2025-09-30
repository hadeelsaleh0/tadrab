<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\evaluation;

class EvaluationsController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id'      => 'required|exists:students,id', 
            'opportunity_id'  => 'required|exists:training_opportunities,opportunity_id',
            'application_id'  => 'required|exists:applications,application_id',
            'rating'          => 'required|integer|min:1|max:5',
            'feedback'        => 'nullable|string',
            'certificate'     => 'required|file|mimes:pdf|max:4096',
        ]);

        $certificatePath = $request->file('certificate')->store('certificates', 'public');

        $evaluation = evaluation::create([
            'student_id'       => $validated['student_id'],
            'opportunity_id'   => $validated['opportunity_id'],
            'application_id'   => $validated['application_id'],
            'rating'           => $validated['rating'],
            'feedback'         => $validated['feedback'],
            'certificate_path' => $certificatePath,
            'evaluation_date'  => now(),
        ]);

        return response()->json([
            'success'    => true,
            'message'    => 'تم إضافة التقييم بنجاح',
            'evaluation' => $evaluation,
        ]);
    }

    public function update(Request $request, $id)
    {
        $evaluation = \App\Models\evaluation::findOrFail($id);

        $validated = $request->validate([
            'rating'    => 'required|integer|min:1|max:5',
            'feedback'  => 'nullable|string',
            'certificate' => 'nullable|file|mimes:pdf|max:4096',
        ]);

        if ($request->hasFile('certificate')) {
            $certificatePath = $request->file('certificate')->store('certificates', 'public');
            $evaluation->certificate_path = $certificatePath;
        }

        $evaluation->rating = $validated['rating'];
        $evaluation->feedback = $validated['feedback'];
        $evaluation->evaluation_date = now();
        $evaluation->save();

        return response()->json([
            'success' => true,
            'message' => 'تم تعديل التقييم بنجاح',
            'evaluation' => $evaluation,
        ]);
    }

}
