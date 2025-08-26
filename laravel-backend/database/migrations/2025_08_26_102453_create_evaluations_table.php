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
        Schema::create('evaluations', function (Blueprint $table) {
                     $table->id('evaluation_id');
    
    $table->foreignId('student_id')->constrained('students')->onUpdate('cascade')->onDelete('restrict');
    
    $table->foreignId('opportunity_id')->constrained('training_opportunities', 'opportunity_id')
          ->references('opportunity_id')->on('training_opportunities')
          ->onUpdate('cascade')->onDelete('restrict');
    
            $table->foreignId('application_id')->constrained('applications')
                ->references('application_id')->on('applications')
                ->onUpdate('cascade')->onDelete('cascade');
            
            $table->tinyInteger('rating');
            $table->text('feedback')->nullable();
            $table->date('evaluation_date')->useCurrent();
            
            $table->unique('application_id','uq_evaluations_application');
            
            $table->timestamps();
            $table->softDeletes();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('evaluations');
    }
};
