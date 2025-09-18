<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    function login(Request $request)  {

       $request->validate([
    'email' => 'required|email',
    'password' => 'required|string'
]);

    $credentials = $request->only('email', 'password');
    $remember = $request->boolean('remember', false);

    if (!Auth::attempt($credentials, $remember)) {
        return response()->json([
            'status' => 'error',
            'message' => 'بيانات الدخول غير صحيحة'
        ], 401);
}

        $user = Auth::user();

        return response()->json([
            'status' => 'success',
            'role' => $user->role,
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email
            ]
        ]);


       
}
}
