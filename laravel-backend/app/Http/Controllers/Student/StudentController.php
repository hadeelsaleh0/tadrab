<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class StudentController extends Controller
{
    function registration(Request $request) {
        $request->validate([
            'name' => 'required|String|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required',
            'studentId' =>  'required|numeric|digits:9|unique',
            'college' => 'required',
            'major' => 'required'
        ]);

        $user  = User::Create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'student',
        ]);

        $student = Student::create([
            'university_id_number' => $request->studentId,
            'major' => $request->major,
            'faculty' => $request->college,
            'user_id' => $user->id,
        ]);
        return response()->json([
            'status' => 'success',
            'message' => 'تم إنشاء حساب الطالب بنجاح',
            'data' => $student,
        ]);
    }
}
