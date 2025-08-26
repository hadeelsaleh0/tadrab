<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Student>
 */
class StudentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
             'university_id_number' => fake()->unique()->numberBetween(1000000, 9999999),
            'user_id' => fake()->unique()->randomElement(User::pluck('id')->toArray()),
            'major' => fake()->word(),
            'faculty' => fake()->word(),
            'cv' => fake()->url(),
            'image' => fake()->imageUrl(640, 480, 'people'),
        ];
    }
}
