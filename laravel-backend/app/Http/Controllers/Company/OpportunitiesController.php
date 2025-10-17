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
        $validated['status'] = 'open';

        $opportunity = TrainingOpportunity::create($validated);
        return response()->json($opportunity, 201);
    }

    public function update(Request $request, $id)
    {
        $opportunity = \App\Models\TrainingOpportunity::findOrFail($id);

        $rules = [
            'title' => 'string|max:255',
            'description' => 'string',
            'start_date' => 'date',
            'end_date' => 'date|after:start_date',
            'training_type' => 'string',
            'max_trainees' => 'integer|min:1',
            'status' => 'string|in:open,closed',
        ];
        $validated = $request->validate($rules);

        $opportunity->update($validated);

        return response()->json($opportunity);
    }
    
}
