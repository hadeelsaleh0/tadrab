<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class AccountController extends Controller
{
 
    public function profile()
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            Log::info('Fetching student profile', ['user_id' => $user->id]);

            $student = $user->student()->first();

            if (!$student) {
                return response()->json([
                    'error' => 'لم يتم العثور على بيانات الطالب'
                ], 404);
            }

            $profileData = [
                'id' => $student->id,
                'name' => $user->name,
                'email' => $user->email,
                'university_id_number' => $student->university_id_number,
                'major' => $student->major,
                'faculty' => $student->faculty,
                'image' => $student->image,
                'image_url' => $student->image && $student->image !== 'students_images/default.jpg' 
                    ? asset('storage/' . $student->image) 
                    : null,
                'cv' => $student->cv,
                'cv_url' => $student->cv ? asset('storage/' . $student->cv) : null,
                'cv_filename' => $student->cv ? basename($student->cv) : null,
                'created_at' => $student->created_at,
                'updated_at' => $student->updated_at
            ];

            Log::info('Student profile fetched successfully', [
                'user_id' => $user->id,
                'student_id' => $student->id
            ]);

            return response()->json($profileData, 200);

        } catch (\Exception $e) {
            Log::error('Error fetching student profile', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'user_id' => auth()->id() ?? 'unauthenticated'
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء جلب بيانات الحساب',
                'debug' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

  
    public function updateProfile(Request $request)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            Log::info('Updating student profile', [
                'user_id' => $user->id,
                'request_data' => $request->except(['image', 'cv'])
            ]);

            $validated = $request->validate([
                'name' => 'sometimes|string|max:255',
                'email' => 'sometimes|email|unique:users,email,' . $user->id,
                'major' => 'sometimes|string|max:100',
                'faculty' => 'sometimes|string|max:100',
                'image' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048', // 2MB
                'cv' => 'sometimes|file|mimes:pdf,doc,docx|max:10240', // 10MB
            ], [
                'image.image' => 'يجب أن يكون الملف صورة صحيحة',
                'image.mimes' => 'يجب أن تكون الصورة من نوع: jpeg, png, jpg, gif',
                'image.max' => 'يجب أن يكون حجم الصورة أقل من 2 ميجابايت',
                'cv.mimes' => 'يجب أن يكون ملف السيرة الذاتية من نوع: PDF, DOC, DOCX',
                'cv.max' => 'يجب أن يكون حجم السيرة الذاتية أقل من 10 ميجابايت',
                'email.unique' => 'البريد الإلكتروني مستخدم مسبقاً'
            ]);

            $student = $user->student()->first();

            if (!$student) {
                return response()->json([
                    'error' => 'لم يتم العثور على بيانات الطالب'
                ], 404);
            }

            DB::beginTransaction();

            try {
                $userUpdateData = [];
                if (isset($validated['name'])) {
                    $userUpdateData['name'] = $validated['name'];
                }
                if (isset($validated['email'])) {
                    $userUpdateData['email'] = $validated['email'];
                }

                if (!empty($userUpdateData)) {
                    $user->update($userUpdateData);
                }

                $studentUpdateData = [];
                if (isset($validated['major'])) {
                    $studentUpdateData['major'] = $validated['major'];
                }
                if (isset($validated['faculty'])) {
                    $studentUpdateData['faculty'] = $validated['faculty'];
                }

                if ($request->hasFile('image')) {
                    if ($student->image && $student->image !== 'students_images/default.jpg') {
                        if (Storage::disk('public')->exists($student->image)) {
                            Storage::disk('public')->delete($student->image);
                        }
                    }

                    $imageFile = $request->file('image');
                    $imageName = 'student_' . $user->id . '_' . time() . '.' . $imageFile->getClientOriginalExtension();
                    
                    if (!Storage::disk('public')->exists('students_images')) {
                        Storage::disk('public')->makeDirectory('students_images');
                    }
                    
                    $imagePath = $imageFile->storeAs('students_images', $imageName, 'public');
                    $studentUpdateData['image'] = $imagePath;
                }

                if ($request->hasFile('cv')) {
                    if ($student->cv) {
                        if (Storage::disk('public')->exists($student->cv)) {
                            Storage::disk('public')->delete($student->cv);
                        }
                    }

                    $cvFile = $request->file('cv');
                    $cvName = 'cv_student_' . $user->id . '_' . time() . '.' . $cvFile->getClientOriginalExtension();
                    
                    if (!Storage::disk('public')->exists('cvs')) {
                        Storage::disk('public')->makeDirectory('cvs');
                    }
                    
                    $cvPath = $cvFile->storeAs('cvs', $cvName, 'public');
                    $studentUpdateData['cv'] = $cvPath;
                }

                if (!empty($studentUpdateData)) {
                    $student->update($studentUpdateData);
                }

                DB::commit();

                $user->refresh();
                $student->refresh();

                Log::info('Student profile updated successfully', [
                    'user_id' => $user->id,
                    'student_id' => $student->id,
                    'updated_fields' => array_merge(array_keys($userUpdateData), array_keys($studentUpdateData))
                ]);

                $updatedProfileData = [
                    'id' => $student->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'university_id_number' => $student->university_id_number,
                    'major' => $student->major,
                    'faculty' => $student->faculty,
                    'image' => $student->image,
                    'image_url' => $student->image && $student->image !== 'students_images/default.jpg' 
                        ? asset('storage/' . $student->image) 
                        : null,
                    'cv' => $student->cv,
                    'cv_url' => $student->cv ? asset('storage/' . $student->cv) : null,
                    'cv_filename' => $student->cv ? basename($student->cv) : null,
                    'updated_at' => $student->updated_at
                ];

                return response()->json([
                    'success' => true,
                    'message' => 'تم تحديث بيانات الحساب بنجاح!',
                    'profile' => $updatedProfileData
                ], 200);

            } catch (\Exception $e) {
                DB::rollBack();
                
                if (isset($imagePath) && Storage::disk('public')->exists($imagePath)) {
                    Storage::disk('public')->delete($imagePath);
                }
                if (isset($cvPath) && Storage::disk('public')->exists($cvPath)) {
                    Storage::disk('public')->delete($cvPath);
                }
                
                throw $e;
            }

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'error' => 'بيانات غير صحيحة',
                'validation_errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            Log::error('Error updating student profile', [
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'user_id' => auth()->id() ?? 'unauthenticated'
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء تحديث بيانات الحساب',
                'debug' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

 
    public function downloadCV()
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            $student = $user->student()->first();

            if (!$student || !$student->cv) {
                return response()->json([
                    'error' => 'لا توجد سيرة ذاتية مرفوعة'
                ], 404);
            }

            if (!Storage::disk('public')->exists($student->cv)) {
                return response()->json([
                    'error' => 'ملف السيرة الذاتية غير موجود'
                ], 404);
            }

            $fileName = 'CV_' . $user->name . '.' . pathinfo($student->cv, PATHINFO_EXTENSION);

            return Storage::disk('public')->download($student->cv, $fileName);

        } catch (\Exception $e) {
            Log::error('Error downloading CV', [
                'message' => $e->getMessage(),
                'user_id' => auth()->id() ?? 'unauthenticated'
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء تحميل السيرة الذاتية'
            ], 500);
        }
    }

 
    public function deleteCV()
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json([
                    'error' => 'يرجى تسجيل الدخول أولاً'
                ], 401);
            }

            $student = $user->student()->first();

            if (!$student || !$student->cv) {
                return response()->json([
                    'error' => 'لا توجد سيرة ذاتية لحذفها'
                ], 404);
            }

            if (Storage::disk('public')->exists($student->cv)) {
                Storage::disk('public')->delete($student->cv);
            }

            $student->update(['cv' => null]);

            Log::info('CV deleted successfully', [
                'user_id' => $user->id,
                'student_id' => $student->id
            ]);

            return response()->json([
                'success' => true,
                'message' => 'تم حذف السيرة الذاتية بنجاح'
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error deleting CV', [
                'message' => $e->getMessage(),
                'user_id' => auth()->id() ?? 'unauthenticated'
            ]);

            return response()->json([
                'error' => 'حدث خطأ أثناء حذف السيرة الذاتية'
            ], 500);
        }
    }
}