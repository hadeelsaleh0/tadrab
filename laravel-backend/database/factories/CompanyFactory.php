<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\company>
 */
class CompanyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
         'field_of_work' => substr(fake()->jobTitle(), 0, 45),
            'description' => substr(fake()->text(200), 0, 255),
            'image' => fake()->imageUrl(640, 480, 'business'),
            'phone' => fake()->phoneNumber(),
            'location' => fake()->city(),
            'commercial_registration_number' => fake()->unique()->numerify('CRN####'),
        ];
    }
}
