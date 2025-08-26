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
        Schema::create('training_opportunities', function (Blueprint $table) {
            $table->id('opportunity_id');
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('title',45);
            $table->tinyText('description');
            $table->date('start_date');
            $table->date('end_date');
            $table->dateTime('posted_date')->useCurrent();
            $table->string('training_type',100);
            $table->integer('max_trainees');
            $table->enum('status',['active','closed']);
            $table->timestamps();
            $table->softDeletes();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_opportunities');
    }
};
