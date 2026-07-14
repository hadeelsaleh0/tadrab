<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Mail\ResetPasswordCodeMail;

class ForgotPasswordControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_send_code_sends_email()
    {
        Mail::fake();
        Cache::flush();

        $user = User::factory()->create(['email' => 'test@example.com']);

        $response = $this->postJson('/api/forgot-password/send-code', [
            'email' => 'test@example.com'
        ]);

        $response->assertStatus(200)
                 ->assertJson(['message' => 'تم إرسال الكود إلى بريدك الإلكتروني']);

        $this->assertNotNull(Cache::get('reset_code_' . $user->email));

        Mail::assertSent(ResetPasswordCodeMail::class, function ($mail) use ($user) {
            return $mail->hasTo($user->email);
        });
    }

    public function test_verify_code_success()
    {
        Cache::flush();
        $user = User::factory()->create(['email' => 'test@example.com']);
        $code = 123456;
        Cache::put('reset_code_' . $user->email, $code, now()->addMinutes(10));

        $response = $this->postJson('/api/forgot-password/verify-code', [
            'email' => $user->email,
            'code' => $code
        ]);

        $response->assertStatus(200)
                 ->assertJson(['message' => 'كود صحيح']);
    }

    public function test_verify_code_failure()
    {
        Cache::flush();
        $user = User::factory()->create(['email' => 'test@example.com']);
        Cache::put('reset_code_' . $user->email, 123456, now()->addMinutes(10));

        $response = $this->postJson('/api/forgot-password/verify-code', [
            'email' => $user->email,
            'code' => 654321
        ]);

        $response->assertStatus(422)
                 ->assertJson(['message' => 'الكود غير صحيح']);
    }

    public function test_reset_password_success()
    {
        Cache::flush();
        $user = User::factory()->create([
            'email' => 'test@example.com',
            'password' => bcrypt('oldpassword')
        ]);
        $code = 123456;
        Cache::put('reset_code_' . $user->email, $code, now()->addMinutes(10));

        $response = $this->postJson('/api/forgot-password/reset-password', [
            'email' => $user->email,
            'code' => $code,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123'
        ]);

        $response->assertStatus(200)
                 ->assertJson(['message' => 'تم تعيين كلمة المرور بنجاح']);

        $user->refresh();
        $this->assertTrue(Hash::check('newpassword123', $user->password));

        $this->assertNull(Cache::get('reset_code_' . $user->email));
    }

    public function test_reset_password_with_wrong_code()
    {
        Cache::flush();
        $user = User::factory()->create(['email' => 'test@example.com']);
        Cache::put('reset_code_' . $user->email, 123456, now()->addMinutes(10));

        $response = $this->postJson('/api/forgot-password/reset-password', [
            'email' => $user->email,
            'code' => 654321,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123'
        ]);

        $response->assertStatus(422)
                 ->assertJson(['message' => 'الكود غير صحيح']);
    }
}
