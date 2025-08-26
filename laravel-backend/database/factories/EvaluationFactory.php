<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\evaluation>
 */
class EvaluationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
           'student_id' => fake()->numberBetween(1, 100),         
            'opportunity_id' => fake()->numberBetween(1, 50),       
            'application_id' => fake()->numberBetween(1, 200),   
            'rating' => fake()->numberBetween(1, 5),           
            'feedback' => fake()->text(150),                          
            'evaluation_date' => fake()->dateTimeBetween('-1 year', 'now'), 
        ];
    }
}
