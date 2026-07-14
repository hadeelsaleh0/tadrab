<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Student;
use App\Models\Company;
use App\Models\Application;
use App\Models\TrainingOpportunity;
use App\Models\Evaluation;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Foundation\Testing\RefreshDatabase;

class CompanyEvaluationsControllerTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function company_can_store_new_evaluation()
    {
        Storage::fake('public');

        $companyUser = User::factory()->create(['role' => 'company']);
        $this->actingAs($companyUser);

        $company = Company::factory()->create(['user_id' => $companyUser->id]);
        $studentUser = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $studentUser->id]);
        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'title' => 'Software Internship'
        ]);
        $application = Application::factory()->create([
            'student_id' => $student->id,
            'training_opportunity_id' => $opportunity->id,
            'status' => 'Accepted'
        ]);

        $file = UploadedFile::fake()->create('certificate.pdf', 500, 'application/pdf');

        $response = $this->postJson('/api/company/evaluations', [
            'student_id' => $student->id,
            'opportunity_id' => $opportunity->opportunity_id,
            'application_id' => $application->application_id,
            'rating' => 5,
            'feedback' => 'Excellent trainee!',
            'certificate' => $file,
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'message' => 'تم إضافة التقييم بنجاح',
                 ]);

        Storage::disk('public')->assertExists('certificates/' . $file->hashName());
        $this->assertDatabaseHas('evaluations', [
            'student_id' => $student->id,
            'rating' => 5,
        ]);
    }

    /** @test */
    public function company_can_update_existing_evaluation()
    {
        Storage::fake('public');

        $companyUser = User::factory()->create(['role' => 'company']);
        $this->actingAs($companyUser);

        $studentUser = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $studentUser->id]);

        $opportunity = TrainingOpportunity::factory()->create();
        $application = Application::factory()->create();

        $evaluation = Evaluation::factory()->create([
            'student_id' => $student->id,
            'opportunity_id' => $opportunity->opportunity_id,
            'application_id' => $application->application_id,
            'rating' => 3,
            'feedback' => 'Good'
        ]);

        $newFile = UploadedFile::fake()->create('updated_certificate.pdf', 800, 'application/pdf');

        $response = $this->postJson("/api/company/evaluations/{$evaluation->id}?_method=PUT", [
            'rating' => 4,
            'feedback' => 'Very Good',
            'certificate' => $newFile,
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'message' => 'تم تعديل التقييم بنجاح',
                 ]);

        Storage::disk('public')->assertExists('certificates/' . $newFile->hashName());
        $this->assertDatabaseHas('evaluations', [
            'id' => $evaluation->id,
            'rating' => 4,
            'feedback' => 'Very Good',
        ]);
    }

    /** @test */
    public function validation_fails_when_required_fields_missing()
    {
        $user = User::factory()->create(['role' => 'company']);
        $this->actingAs($user);

        $response = $this->postJson('/api/company/evaluations', []);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors([
            'student_id',
            'opportunity_id',
            'application_id',
            'rating',
            'certificate',
        ]);
    }
}
