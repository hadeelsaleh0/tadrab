<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('training_reports', function () {
            DB::statement("
                ALTER TABLE training_reports
                ADD CONSTRAINT chk_trainingreports_student_pdf
                CHECK (student_report IS NULL OR LOWER(student_report) LIKE '%.pdf')
            ");
            DB::statement("
                ALTER TABLE training_reports
                ADD CONSTRAINT chk_trainingreports_company_pdf
                CHECK (company_letter IS NULL OR LOWER(company_letter) LIKE '%.pdf')
            ");
        });
    }

    public function down(): void
    {
        Schema::table('training_reports', function () {
            DB::statement("ALTER TABLE training_reports DROP CONSTRAINT IF EXISTS chk_trainingreports_student_pdf;");
            DB::statement("ALTER TABLE training_reports DROP CONSTRAINT IF EXISTS chk_trainingreports_company_pdf;");
        });
    }
};
