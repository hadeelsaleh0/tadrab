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
        Schema::table('companies', function (Blueprint $table) {
            $table->tinyText('description')->nullable()->change();
            $table->string('phone', 45)->nullable()->change();
            $table->string('commercial_registration_number', 45)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->tinyText('description')->nullable(false)->change();
            $table->string('phone', 45)->nullable(false)->change();
            $table->string('commercial_registration_number', 45)->nullable(false)->change();
        });
    }
};
