<?php

namespace Tests\Unit;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use App\Models\Student;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class StudentAccountControllerTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Helper to create a user and linked student
     */
    protected function createStudentWithUser()
    {
        $user = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create([
            'user_id' => $user->id,
            'university_id_number' => '123456789',
            'major' => 'Computer Science',
            'faculty' => 'Science',
            'image' => 'students_images/default.jpg',
            'cv' => null,
        ]);

        return [$user, $student];
    }

    /** @test */
    public function profile_returns_student_data()
    {
        [$user, $student] = $this->createStudentWithUser();

        $response = $this->actingAs($user)->getJson('/student/profile');

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'id' => $student->id,
                     'name' => $user->name,
                     'email' => $user->email,
                     'university_id_number' => $student->university_id_number,
                     'major' => $student->major,
                     'faculty' => $student->faculty,
                 ]);
    }

    /** @test */
    public function update_profile_changes_student_data()
    {
        Storage::fake('public');
        [$user, $student] = $this->createStudentWithUser();

        $updateData = [
            'name' => 'New Name',
            'email' => 'newemail@example.com',
            'major' => 'Physics',
            'faculty' => 'Engineering',
            'image' => UploadedFile::fake()->image('profile.jpg'),
            'cv' => UploadedFile::fake()->create('cv.pdf', 100),
        ];

        $response = $this->actingAs($user)->putJson('/student/profile', $updateData);

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'name' => 'New Name',
                     'email' => 'newemail@example.com',
                     'major' => 'Physics',
                     'faculty' => 'Engineering',
                 ]);

        $student->refresh();
        $this->assertEquals('Physics', $student->major);
        $this->assertEquals('Engineering', $student->faculty);
        $this->assertNotNull($student->image);
        $this->assertNotNull($student->cv);
    }

    /** @test */
    public function download_cv_returns_file()
    {
        Storage::fake('public');
        [$user, $student] = $this->createStudentWithUser();

        $cv = UploadedFile::fake()->create('cv.pdf', 100);
        $student->update(['cv' => $cv->storeAs('cvs', 'cv.pdf', 'public')]);

        $response = $this->actingAs($user)->get('/student/cv/download');

        $response->assertStatus(200);
        $this->assertStringContainsString('CV_', $response->headers->get('content-disposition'));
    }

    /** @test */
    public function delete_cv_removes_file()
    {
        Storage::fake('public');
        [$user, $student] = $this->createStudentWithUser();

        $cv = UploadedFile::fake()->create('cv.pdf', 100);
        $cvPath = $cv->storeAs('cvs', 'cv.pdf', 'public');
        $student->update(['cv' => $cvPath]);

        $response = $this->actingAs($user)->deleteJson('/student/cv/delete');

        $response->assertStatus(200)
                 ->assertJsonFragment(['success' => true]);

        Storage::disk('public')->assertMissing($cvPath);
        $this->assertDatabaseMissing('students', ['cv' => $cvPath]);
    }
}
