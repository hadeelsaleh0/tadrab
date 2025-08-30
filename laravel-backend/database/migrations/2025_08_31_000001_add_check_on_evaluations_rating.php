<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('evaluations', function () {
            DB::statement("
                ALTER TABLE evaluations
                ADD CONSTRAINT chk_evaluations_rating
                CHECK (rating BETWEEN 1 AND 5)
            ");
        });
    }

    public function down(): void
    {
        Schema::table('evaluations', function () {
            DB::statement("ALTER TABLE evaluations DROP CONSTRAINT IF EXISTS chk_evaluations_rating;");
        });
    }
};
