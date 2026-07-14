<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class StudentRequestsTest extends TestCase
{
    use RefreshDatabase;

    protected $student;

    protected function setUp(): void
    {
        parent::setUp();
        // إنشاء مستخدم وهمي
        $this->student = User::factory()->create();
    }

    /** @test */
    public function unauthenticated_user_cannot_get_applications()
    {
        $response = $this->getJson('/api/student/applications');

        $response->assertStatus(401)
                 ->assertJson(['error' => 'يرجى تسجيل الدخول أولاً']);
    }

    /** @test */
    public function authenticated_user_can_get_applications()
    {
        $this->actingAs($this->student);

        $application = Application::factory()->create([
            'student_id' => $this->student->id
        ]);

        $response = $this->getJson('/api/student/applications');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     '*' => [
                         'id',
                         'application_id',
                         'student_id',
                         'opportunity_id',
                         'status',
                         'applied_at',
                         'opportunity' => [
                             'title',
                             'company' => [
                                 'field_of_work',
                                 'user' => [
                                     'name',
                                     'email'
                                 ]
                             ]
                         ],
                         'report',
                         'training_letter'
                     ]
                 ]);
    }

    /** @test */
    public function student_can_upload_report()
    {
        $this->actingAs($this->student);

        Storage::fake('public');

        $file = UploadedFile::fake()->create('report.pdf', 100);

        $application = Application::factory()->create([
            'student_id' => $this->student->id,
            'status' => 'accepted'
        ]);

        $response = $this->postJson('/api/student/upload-report', [
            'opportunity_id' => $application->opportunity_id,
            'report_file' => $file
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true
                 ]);

        Storage::disk('public')->assertExists('reports/' . $response['file_name']);
    }
}
