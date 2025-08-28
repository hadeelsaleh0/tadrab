<?php

namespace Database\Factories;

use App\Models\User;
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
        'field_of_work' =>$this->faker->text(30),
        'description' => $this->faker->sentence(),
        'image' => $this->faker->imageUrl(),
        'phone' => $this->faker->phoneNumber(),
        'location' => $this->faker->city(),
        'commercial_registration_number' => $this->faker->unique()->bothify('CRN####'), 
        'user_id' => User::all()->random()->id,
    ];
    
    }
}
