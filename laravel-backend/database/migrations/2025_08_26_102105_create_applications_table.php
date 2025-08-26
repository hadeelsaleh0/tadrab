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
        Schema::create('applications', function (Blueprint $table) {
              $table->id('application_id');
            $table->foreignId('opportunity_id')->constrained('training_opportunities','opportunity_id')->onUpdate('cascade')->onDelete('restrict');
            $table->foreignId('student_id')->constrained()->onUpdate('cascade')->onDelete('restrict');
            $table->enum('status', ['Pending', 'Accepted', 'Rejected'])->default('Pending');
            $table->dateTime('applied_at')->useCurrent(); 
            $table->unique(['student_id','opportunity_id'],'uq_application_student_opportunity');

            $table->timestamps();
            $table->softDeletes();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
