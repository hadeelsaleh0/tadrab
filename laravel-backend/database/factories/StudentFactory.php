<?php

namespace Database\Factories;

use App\Models\Student;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class StudentFactory extends Factory
{
    protected $model = Student::class;

    public function definition()
    {
        return [
            'user_id' => User::factory(),
            'university_id_number' => $this->faker->unique()->numberBetween(100000000, 299999999),
            'major' => $this->faker->word,
            'faculty' => $this->faker->word,
            'image' => 'students_images/default.jpg',
            'cv' => null,
        ];
    }
}
