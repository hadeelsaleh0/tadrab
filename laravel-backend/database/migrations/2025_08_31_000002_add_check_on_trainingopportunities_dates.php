<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('training_opportunities', function () {
            DB::statement("
                ALTER TABLE training_opportunities
                ADD CONSTRAINT chk_trainingopportunities_dates
                CHECK (start_date <= end_date)
            ");
        });
    }

    public function down(): void
    {
        Schema::table('training_opportunities', function () {
            DB::statement("ALTER TABLE training_opportunities DROP CONSTRAINT IF EXISTS chk_trainingopportunities_dates;");
        });
    }
};
