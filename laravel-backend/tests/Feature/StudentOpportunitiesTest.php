<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Student;
use App\Models\Company;
use App\Models\TrainingOpportunity;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;

class StudentOpportunitiesTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function it_returns_open_opportunities()
    {
        $company = Company::factory()->create();
        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'status' => 'open'
        ]);

        $response = $this->getJson('/api/student/opportunities');

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'status' => 'open',
                     'title' => $opportunity->title
                 ]);
    }

    /** @test */
    public function unauthenticated_user_gets_empty_applications_list()
    {
        $response = $this->getJson('/api/student/applications-status');
        $response->assertStatus(200)
                 ->assertJson(['applications' => []]);
    }

    /** @test */
    public function authenticated_student_can_apply_to_opportunity()
    {
        $studentUser = User::factory()->create(['role' => 'student']);
        $this->actingAs($studentUser);

        $student = Student::factory()->create(['user_id' => $studentUser->id]);
        $company = Company::factory()->create();
        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'status' => 'open'
        ]);

        $response = $this->postJson('/api/student/apply', [
            'opportunity_id' => $opportunity->opportunity_id
        ]);

        $response->assertStatus(201)
                 ->assertJson([
                     'success' => true,
                     'status' => 'pending'
                 ]);

        $this->assertDatabaseHas('applications', [
            'student_id' => $student->id,
            'opportunity_id' => $opportunity->opportunity_id,
            'status' => 'pending'
        ]);
    }

    /** @test */
    public function student_cannot_apply_twice_to_same_opportunity()
    {
        $studentUser = User::factory()->create(['role' => 'student']);
        $this->actingAs($studentUser);

        $student = Student::factory()->create(['user_id' => $studentUser->id]);
        $company = Company::factory()->create();
        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'status' => 'open'
        ]);

        DB::table('applications')->insert([
            'student_id' => $student->id,
            'opportunity_id' => $opportunity->opportunity_id,
            'status' => 'pending',
            'applied_at' => now(),
        ]);

        $response = $this->postJson('/api/student/apply', [
            'opportunity_id' => $opportunity->opportunity_id
        ]);

        $response->assertStatus(400)
                 ->assertJson([
                     'message' => 'لقد سبق وأن قدمت على هذه الفرصة من قبل'
                 ]);
    }
}
