<?php

namespace Database\Factories;

use App\Models\company;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\TrainingOpportunity; // تأكد من هذا السطر

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TrainingOpportunity>
 */
class TrainingOpportunityFactory extends Factory
{
    protected $model = TrainingOpportunity::class; 

    public function definition(): array
    {
        //pluck تُستخدم لاستخراج عمود واحد فقط من جدول أو مجموعة بيانات وإرجاعه كمصفوفة (array)
       $companyIds = company::pluck('id')->toArray();

    return [
        'company_id' => fake()->randomElement($companyIds), 
        'title' => fake()->sentence(3),
        'description' => fake()->text(200),
        'start_date' => fake()->dateTimeBetween('-1 month', '+1 month'),
        'end_date' => fake()->dateTimeBetween('+1 month', '+3 month'),
        'posted_date' => fake()->dateTimeBetween('-2 months', 'now'),
        'training_type' => fake()->randomElement(['online', 'offline', 'hybrid']),
        'max_trainees' => fake()->numberBetween(5, 50),
        'status' => fake()->randomElement(['open','closed','pending']),
    


        ];
    }
}
