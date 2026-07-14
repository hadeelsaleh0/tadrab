<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Student;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class StudentAccountControllerTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function profile_returns_student_data()
    {
        $user = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create([
            'user_id' => $user->id,
            'major' => 'Computer Science',
            'faculty' => 'IT'
        ]);

        $this->actingAs($user);

        $response = $this->getJson('/api/student/profile');

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'name' => $user->name,
                     'major' => 'Computer Science',
                     'faculty' => 'IT'
                 ]);
    }

    /** @test */
    public function update_profile_can_update_student_data()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $user->id]);

        $this->actingAs($user);

        $image = UploadedFile::fake()->image('photo.jpg');
        $cv = UploadedFile::fake()->create('cv.pdf', 500, 'application/pdf');

        $response = $this->postJson('/api/student/update-profile', [
            'name' => 'Updated Name',
            'major' => 'AI Engineering',
            'faculty' => 'Engineering',
            'image' => $image,
            'cv' => $cv
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'message' => 'تم تحديث بيانات الحساب بنجاح!'
                 ]);

        $this->assertDatabaseHas('users', ['name' => 'Updated Name']);
        $this->assertDatabaseHas('students', ['major' => 'AI Engineering']);

        // التأكد أن الملفات تم حفظها
        Storage::disk('public')->assertExists('students_images');
        Storage::disk('public')->assertExists('cvs');
    }

    /** @test */
    public function download_cv_returns_file_if_exists()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $user->id]);

        $cv = UploadedFile::fake()->create('cv.pdf', 200);
        $path = $cv->storeAs('cvs', 'cv_test.pdf', 'public');
        $student->update(['cv' => $path]);

        $this->actingAs($user);

        $response = $this->get('/api/student/download-cv');

        $response->assertOk();
    }

    /** @test */
    public function delete_cv_removes_cv_file()
    {
        Storage::fake('public');

        $user = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $user->id]);

        // إنشاء ملف CV وهمي
        $cv = UploadedFile::fake()->create('cv.pdf', 200);
        $path = $cv->storeAs('cvs', 'cv_test.pdf', 'public');
        $student->update(['cv' => $path]);

        $this->actingAs($user);

        $response = $this->deleteJson('/api/student/delete-cv');

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'message' => 'تم حذف السيرة الذاتية بنجاح'
                 ]);

        Storage::disk('public')->assertMissing($path);
        $this->assertDatabaseHas('students', ['cv' => null]);
    }
}
