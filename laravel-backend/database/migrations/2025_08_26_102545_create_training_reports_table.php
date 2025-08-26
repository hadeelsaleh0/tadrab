<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('training_reports', function (Blueprint $table) {
                       $table->id('report_id');
            $table->foreignId('application_id')->constrained('applications','application_id')->onUpdate('cascade')->onDelete('restrict');
            $table->string('student_report',255)->nullable();
            $table->string('company_letter',255)->nullable();
            $table->enum('university_status',['Pending','Approved','Rejected']);
            $table->dateTime('last_updated')->nullable();
            $table->unique('application_id','uq_reports_applications');
            $table->timestamps();
            $table->softDeletes();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_reports');
    }
};
