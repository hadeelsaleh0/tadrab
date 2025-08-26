<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TrainingReport>
 */
class TrainingReportFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'application_id' => fake()->numberBetween(1, 200),                
            'student_report' => fake()->text(150),                              
            'company_letter' => fake()->text(100),                          
            'university_status' => fake()->randomElement(['approved', 'pending', 'rejected']), 
            'last_updated' => fake()->dateTimeBetween('-6 months', 'now'), 
        ];
    }
}
