<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Company;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

class CompanyControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_success()
    {
        $response = $this->postJson('/api/company/register', [
            'name'          => 'Test Company',
            'email'         => 'company@test.com',
            'password'      => 'password123',
            'companyId'     => 12345,
            'businessField' => 'IT Services',
            'address'       => 'Gaza, Palestine',
        ]);

        $response->assertStatus(200)
                 ->assertJson([
                     'status'  => 'success',
                     'message' => 'تم إنشاء  حساب الشركة بنجاح'
                 ]);

        $this->assertDatabaseHas('users', [
            'email' => 'company@test.com',
            'role'  => 'company'
        ]);

        $this->assertDatabaseHas('companies', [
            'field_of_work' => 'IT Services',
            'location'      => 'Gaza, Palestine',
        ]);
    }

    public function test_registration_duplicate_email_fails()
    {
        User::factory()->create(['email' => 'company@test.com']);

        $response = $this->postJson('/api/company/register', [
            'name'          => 'Test Company 2',
            'email'         => 'company@test.com',
            'password'      => 'password123',
            'businessField' => 'IT Services',
            'address'       => 'Gaza, Palestine',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('email');
    }

    public function test_registration_password_too_short()
    {
        $response = $this->postJson('/api/company/register', [
            'name'          => 'Test Company',
            'email'         => 'newcompany@test.com',
            'password'      => 'short', 
            'businessField' => 'IT Services',
            'address'       => 'Gaza, Palestine',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('password');
    }
}
