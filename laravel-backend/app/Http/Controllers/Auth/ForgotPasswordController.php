<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class ForgotPasswordController extends Controller
{
    public function sendCode(Request $request)
    {
        $email = $request->input('email');
        $request->merge(['email' => $email]);
        $request->validate(['email' => 'required|email|exists:users,email']);
        $code = rand(100000, 999999);
        Cache::put('reset_code_' . $email, $code, now()->addMinutes(10));

        Mail::raw("رمز التحقق لإعادة تعيين كلمة المرور: $code", function($msg) use ($email) {
            $msg->to($email)->subject('رمز التحقق');
        });

        return response()->json(['message' => 'تم إرسال الكود إلى بريدك الإلكتروني']);
    }

    public function verifyCode(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'code' => 'required'
        ]);
        $savedCode = Cache::get('reset_code_' . $request->email);
        if ($savedCode && $request->code == $savedCode) {
            return response()->json(['message' => 'كود صحيح']);
        }
        return response()->json(['message' => 'الكود غير صحيح'], 422);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'code' => 'required',
            'password' => 'required|confirmed|min:8'
        ]);
        $savedCode = Cache::get('reset_code_' . $request->email);
        if (!$savedCode || $request->code != $savedCode) {
            return response()->json(['message' => 'الكود غير صحيح'], 422);
        }
        $user = User::where('email', $request->email)->first();
        $user->password = Hash::make($request->password);
        $user->save();
        Cache::forget('reset_code_' . $request->email);

        return response()->json(['message' => 'تم تعيين كلمة المرور بنجاح']);
    }
}