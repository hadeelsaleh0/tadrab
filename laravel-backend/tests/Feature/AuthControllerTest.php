<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;


class AuthControllerTest extends TestCase
{
    use RefreshDatabase; 

    public function test_login_with_valid_credentials()
    {
        $user = User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'test@example.com',
            'password' => 'password123',
            'remember' => true
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'status',
                     'role',
                     'token',
                     'remember',
                     'data' => [
                         'id',
                         'name',
                         'email'
                     ]
                 ]);
    }

    public function test_login_with_invalid_credentials()
    {
        $response = $this->postJson('/api/login', [
            'email' => 'wrong@example.com',
            'password' => 'wrongpassword'
        ]);

        $response->assertStatus(401)
                 ->assertJson([
                     'status' => 'error',
                     'message' => 'بيانات الدخول غير صحيحة'
                 ]);
    }
        public function test_logout()
        {
            $user = User::factory()->create([
                'email' => 'testlogout@example.com',
                'password' => bcrypt('password123'),
            ]);

            Sanctum::actingAs($user);

            $response = $this->postJson('/api/logout');

            $response->assertStatus(200)
                    ->assertJson([
                        'status' => 'success',
                        'message' => 'تم تسجيل الخروج بنجاح'
                    ]);
        }

}
