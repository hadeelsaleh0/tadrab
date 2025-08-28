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
                    'university_id_number' => $this->faker->unique()->numerify('U####'),
                    'major' => $this->faker->word(),
                    'faculty' => $this->faker->word(),
                    'cv' => $this->faker->text(100),
                    'image' => $this->faker->imageUrl(),
        ];
    }
}
