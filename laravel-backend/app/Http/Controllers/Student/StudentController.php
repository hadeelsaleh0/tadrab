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
            'name'       => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'password'   => 'required|string|min:9',
            'studentId'  => [
                'required',
                'digits:9',
                'unique:students,university_id_number',
                'regex:/^[12]/'
            ],
            'major'      => 'required|string',
            'college'    => 'required|string',
        ], [
            'password.min'     => 'كلمة المرور يجب أن تكون 9 أحرف أو أكثر',
            'studentId.digits' => 'الرقم الجامعي يجب أن يتكون من 9 أرقام فقط',
            'studentId.regex'  => 'الرقم الجامعي يجب أن يبدأ بـ 1 أو 2',
            'email.unique'     => 'البريد الإلكتروني مستخدم بالفعل.',
            'studentId.unique' => 'الرقم الجامعي مستخدم بالفعل.',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
        ]);
        
        $user->role = 'student';
        $user->save();

        $student = Student::create([
            'user_id'              => $user->id,
            'university_id_number' => $request->studentId, 
            'major'                => $request->major,
            'faculty'              => $request->college,   
        ]);

        // إنشاء توكن مباشرة بعد التسجيل
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status'  => 'success',
            'message' => 'تم إنشاء الحساب بنجاح',
            'data'    => $student,
            'token'   => $token,
            'role'    => $user->role,
        ]);
    }
}
