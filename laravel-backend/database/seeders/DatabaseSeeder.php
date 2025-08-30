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
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        Company::truncate();                         
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        User::factory(10)->create();
        $users = User::all();

      Company::factory($users->count())->make()->each(function($company) use (&$users) {
            $company->user_id = $users->pop()->id;   
            $company->save();
     });
    
    foreach ($users as $user) {
    Student::factory()->create([
        'user_id' => $user->id,
    ]);
}
    }
}
