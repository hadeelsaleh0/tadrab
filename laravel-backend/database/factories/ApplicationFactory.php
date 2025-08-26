<?php

namespace Database\Factories;

use App\Models\Student;
use App\Models\TrainingOpportunity;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\application>
 */
class ApplicationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $studentIds = Student::pluck('id')->toArray();
        $opportunityIds = TrainingOpportunity::pluck('id')->toArray();

        return [
            'student_id' => $this->faker->unique()->randomElement($studentIds),
            'opportunity_id' => $this->faker->unique()->randomElement($opportunityIds),
            'status' => $this->faker->randomElement(['pending', 'accepted', 'rejected']),
            'applied_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
        ];
    }
}
