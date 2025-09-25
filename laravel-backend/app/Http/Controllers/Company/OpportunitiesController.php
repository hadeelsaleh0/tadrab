<?php
namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\TrainingOpportunity;

class OpportunitiesController extends Controller
{
    public function index(Request $request)
    {
        $company = \App\Models\Company::where('user_id', $request->user()->id)->first();
        if (!$company) {
            return response()->json([]);
        }
        $opportunities = \App\Models\TrainingOpportunity::where('company_id', $company->id)->get();
        return response()->json($opportunities);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',            
            'training_type' => 'required|string',
            'max_trainees' => 'required|integer|min:1',
        ]);

        $company = \App\Models\Company::where('user_id', $request->user()->id)->first();

        if (!$company) {
            return response()->json(['error' => 'الشركة غير موجودة لهذا المستخدم'], 404);
        }

        $validated['company_id'] = $company->id;

        $opportunity = TrainingOpportunity::create($validated);
        return response()->json($opportunity, 201);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'training_type' => 'required|string',
            'max_trainees' => 'required|integer|min:1',
            'status' => 'required|string|in:open,closed',
        ]);

        foreach (['title', 'description', 'start_date', 'end_date', 'training_type', 'max_trainees', 'status'] as $field) {
            if (trim($request->$field) === '' || $request->$field === null) {
                return response()->json([
                    'error' => "الحقل '{$field}' لا يمكن أن يكون فارغاً"
                ], 422);
            }
        }

        $opportunity = \App\Models\TrainingOpportunity::findOrFail($id);
        $opportunity->update($request->all());
        return response()->json($opportunity);
    }
    
}
