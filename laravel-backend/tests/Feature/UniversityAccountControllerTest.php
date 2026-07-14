<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\University;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UniversityAccountControllerTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $university;

    protected function setUp(): void
    {
        parent::setUp();

        // إنشاء مستخدم
        $this->user = User::factory()->create([
            'role' => 'university',
        ]);

        // إنشاء الجامعة المرتبطة بالمستخدم
        $this->university = University::factory()->create([
            'user_id' => $this->user->id,
        ]);
    }

    /** @test */
    public function profile_returns_university_data()
    {
        $response = $this->actingAs($this->user)->getJson('/university/profile');

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'id' => $this->user->id,
                     'name' => $this->user->name,
                     'email' => $this->user->email,
                 ]);
    }

    /** @test */
    public function update_profile_without_image_succeeds()
    {
        $response = $this->actingAs($this->user)->putJson('/university/profile', []);

        $response->assertStatus(200)
                 ->assertJsonFragment([
                     'success' => true,
                 ]);
    }
}
