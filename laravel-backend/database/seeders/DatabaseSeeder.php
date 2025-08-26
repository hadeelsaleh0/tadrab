<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\Student;
use App\Models\Application;
use App\Models\Evaluation;

use App\Models\TrainingOpportunity;
use App\Models\TrainingReport;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
          $users = User::all();

            Company::factory(20)->make()->each(function($company) use ($users) {
                $company->user_id = $users->random()->id; // عشوائي
                $company->save();
            });


        Student::factory($users->count())->make()->each(function($student) use (&$users) {
            $student->user_id = $users->pop()->id; 
            $student->save();
        });

        $companies = Company::all(); 

        TrainingOpportunity::factory(50)->make()->each(function($opportunity) use ($companies) {
            $opportunity->company_id = $companies->random()->id; 
            $opportunity->save();
        });
        $studentIds = Student::pluck('id')->toArray();

        Application::factory(200)->make()->each(function($application) use ($studentIds) {
            $application->student_id = fake()->randomElement($studentIds);
            $application->save();
});
        Evaluation::factory(150)->create();
        TrainingReport::factory(150)->create();

    }
}
