<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Company;
use App\Models\TrainingOpportunity;
use Illuminate\Foundation\Testing\RefreshDatabase;

class CompanyOpportunitiesControllerTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function company_can_view_its_opportunities()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);
        $this->actingAs($user);

        $opportunities = TrainingOpportunity::factory()->count(2)->create([
            'company_id' => $company->id,
        ]);

        $response = $this->getJson('/api/company/opportunities');

        $response->assertStatus(200)
                 ->assertJsonCount(2)
                 ->assertJsonFragment(['company_id' => $company->id]);
    }

    /** @test */
    public function company_can_create_new_opportunity()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);
        $this->actingAs($user);

        $data = [
            'title' => 'Laravel Internship',
            'description' => 'Build web apps using Laravel.',
            'start_date' => now()->addDays(5)->toDateString(),
            'end_date' => now()->addDays(30)->toDateString(),
            'training_type' => 'onsite',
            'max_trainees' => 5,
        ];

        $response = $this->postJson('/api/company/opportunities', $data);

        $response->assertStatus(201)
                 ->assertJsonFragment([
                     'title' => 'Laravel Internship',
                     'status' => 'open',
                 ]);

        $this->assertDatabaseHas('training_opportunities', [
            'title' => 'Laravel Internship',
            'company_id' => $company->id,
        ]);
    }

    /** @test */
    public function company_can_update_opportunity()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);
        $this->actingAs($user);

        $opportunity = TrainingOpportunity::factory()->create([
            'company_id' => $company->id,
            'title' => 'Old Title',
            'status' => 'open'
        ]);

        $updateData = [
            'title' => 'Updated Title',
            'status' => 'closed',
        ];

        $response = $this->putJson("/api/company/opportunities/{$opportunity->id}", $updateData);

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'title' => 'Updated Title',
                     'status' => 'closed',
                 ]);

        $this->assertDatabaseHas('training_opportunities', [
            'id' => $opportunity->id,
            'title' => 'Updated Title',
            'status' => 'closed',
        ]);
    }

    /** @test */
    public function validation_fails_when_creating_opportunity_with_invalid_data()
    {
        $user = User::factory()->create(['role' => 'company']);
        $company = Company::factory()->create(['user_id' => $user->id]);
        $this->actingAs($user);

        $response = $this->postJson('/api/company/opportunities', [
            'title' => '',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors([
            'title',
            'description',
            'start_date',
            'end_date',
            'training_type',
            'max_trainees',
        ]);
    }
}
