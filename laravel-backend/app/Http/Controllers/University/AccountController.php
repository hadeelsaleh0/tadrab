<?php

namespace App\Http\Controllers\University;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\University; // أضف هذا
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class AccountController extends Controller
{
    // جلب بيانات الجامعة من جدول users مباشرة
    public function profile()
    {
        $user = Auth::user();
        
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // جلب بيانات الجامعة من جدول universities
        $university = University::where('user_id', $user->id)->first();
        
        if (!$university) {
            return response()->json(['error' => 'University not found'], 404);
        }

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'img' => $university->image_url ? asset('storage/' . $university->image_url) : '',
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // جلب بيانات الجامعة
        $university = University::where('user_id', $user->id)->first();
        
        if (!$university) {
            return response()->json(['error' => 'University not found'], 404);
        }

        $validated = $request->validate([
            'img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('img')) {
            // حذف الصورة القديمة
            if ($university->image_url && Storage::disk('public')->exists($university->image_url)) {
                Storage::disk('public')->delete($university->image_url);
            }

            // رفع الصورة الجديدة
            $imagePath = $request->file('img')->store('university_images', 'public');
            $university->update(['image_url' => $imagePath]);
        }

        return response()->json([
            'success' => true,
            'message' => 'تم تحديث الصورة بنجاح',
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'img' => $university->image_url ? asset('storage/' . $university->image_url) : '',
            ]
        ]);
    }
}