<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Company;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CompanyAccountControllerTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function profile_returns_company_data()
    {
        $user = User::factory()->create();
        $company = Company::factory()->create(['user_id' => $user->id]);

        $this->actingAs($user);

        $response = $this->getJson('/api/company/profile');

        $response->assertStatus(200)
                 ->assertJson([
                     'id' => $company->company_id,
                     'name' => $user->name,
                     'email' => $user->email,
                 ]);
    }

    /** @test */
    public function update_profile_updates_company_data()
    {
        Storage::fake('public');

        $user = User::factory()->create();
        $company = Company::factory()->create(['user_id' => $user->id]);

        $this->actingAs($user);

        $data = [
            'name' => 'New Name',
            'specialty' => 'IT Services',
            'description' => 'New description',
            'phone' => '0599999999',
            'location' => 'Gaza',
            'commercialNumber' => 'ABC123',
            'img' => UploadedFile::fake()->image('logo.jpg')
        ];

        $response = $this->postJson('/api/company/update-profile', $data);

        $response->assertStatus(200)
                 ->assertJson([
                     'success' => true,
                     'message' => 'تم تحديث الملف الشخصي بنجاح',
                 ]);

        $this->assertDatabaseHas('users', ['name' => 'New Name']);
        $this->assertDatabaseHas('companies', [
            'specialty' => 'IT Services',
            'phone' => '0599999999',
        ]);

        $filePath = $response->json('data.img');
        $this->assertStringContainsString('storage/company_images', $filePath);
    <<i class="fas fa-helmet-battle  nbcmfcbnB  "></i>
    }
}
