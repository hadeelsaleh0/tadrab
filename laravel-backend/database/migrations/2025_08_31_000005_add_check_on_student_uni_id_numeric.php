<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('students', function () {
            DB::statement("
                ALTER TABLE students
                ADD CONSTRAINT chk_student_uni_id_numeric
                CHECK (university_id_number IS NULL OR university_id_number REGEXP '^[0-9]{9}$')
            ");
        });
    }

    public function down(): void
    {
        Schema::table('students', function () {
            DB::statement("ALTER TABLE students DROP CONSTRAINT IF EXISTS chk_student_uni_id_numeric;");
        });
    }
};
