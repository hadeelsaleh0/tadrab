<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Company;
use App\Models\Application;
use App\Models\Student;
use App\Models\TrainingOpportunity;
use App\Models\Evaluation;
use Illuminate\Foundation\Testing\RefreshDatabase;

class CompanyTraineesControllerTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function it_returns_empty_array_if_company_not_found()
    {
        $user = User::factory()->create(['role' => 'company']);
        $this->actingAs($user);

        $response = $this->getJson('/api/company/trainees');

        $response->assertStatus(200)
                 ->assertExactJson([]); 
    }

    /** @test */
    public function it_returns_list_of_accepted_trainees_for_company()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);

        $studentUser = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create([
            'user_id' => $studentUser->id,
            'major' => 'Computer Science',
            'university_id_number' => '20201234'
        ]);

        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'title' => 'Web Developer Internship'
        ]);

        $application = Application::factory()->create([
            'student_id' => $student->id,
            'training_opportunity_id' => $opportunity->id,
            'status' => 'Accepted'
        ]);

        $evaluation = Evaluation::factory()->create([
            'application_id' => $application->id,
            'performance' => 90,
            'comment' => 'Excellent work'
        ]);

        $this->actingAs($user);

        $response = $this->getJson('/api/company/trainees');

        $response->assertStatus(200);
        $response->assertJsonFragment([
            'studentName' => $studentUser->name,
            'major' => 'Computer Science',
            'email' => $studentUser->email,
            'opportunityTitle' => 'Web Developer Internship',
            'hasEvaluation' => true
        ]);
    }

    /** @test */
    public function it_does_not_return_trainees_if_status_not_accepted()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);

        $studentUser = User::factory()->create(['role' => 'student']);
        $student = Student::factory()->create(['user_id' => $studentUser->id]);

        $opportunity = TrainingOpportunity::factory()->create(['company_id' => $company->id]);
        Application::factory()->create([
            'student_id' => $student->id,
            'training_opportunity_id' => $opportunity->id,
            'status' => 'Pending'
        ]);

        $this->actingAs($user);

        $response = $this->getJson('/api/company/trainees');

        $response->assertStatus(200);
        $response->assertJsonCount(0);
    }
}
