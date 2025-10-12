<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\TrainingOpportunity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OpportunitiesController extends Controller
{
    public function index(Request $request)
    {
          $opportunities = TrainingOpportunity::with('company.user')
            ->where('status', 'open')
            ->get();

        return response()->json($opportunities);
    }

   public function apply(Request $request)
{
    $validated = $request->validate([
        'opportunityId' => 'required|exists:training_opportunities,opportunity_id',
        'studentId' => 'required|exists:users,id',
    ]);

    // تحقق إذا الطالب سبق وقدّم
    $exists = DB::table('applications')
        ->where('student_id', $validated['studentId'])
        ->where('opportunity_id', $validated['opportunityId'])
        ->exists();

    if ($exists) {
        return response()->json(['message' => 'لقد سبق وأن قدمت على هذه الفرصة'], 400);
    }

    DB::table('applications')->insert([
        'opportunity_id' => $validated['opportunityId'],
        'student_id' => $validated['studentId'],
        'applied_at' => now(),
        'status' => 'Pending',
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    return response()->json(['message' => 'تم إرسال طلبك بنجاح']);
}


public function getOpportunities(Request $request)
{
       $query = TrainingOpportunity::with('company.user')->where('status', 'open');

        if ($request->filled('q')) {
            $q = $request->q;
            $query->where(function($subQuery) use ($q) {
                $subQuery->where('title', 'LIKE', "%$q%")
                         ->orWhere('description', 'LIKE', "%$q%")
                         ->orWhereHas('company.user', function($q2) use ($q) {
                             $q2->where('name', 'LIKE', "%$q%");
                         });
            });
        }

       if ($request->filled('type')) {
        $type = $request->type;

        if ($type !== "الكل" && $type !== "الاثنان معًا") {
            $query->where('training_type', $type);
        }
}
        return response()->json($query->get());
}


}