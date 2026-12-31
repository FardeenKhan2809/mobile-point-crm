<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ac_catalog_models', function (Blueprint $table) {
            $table->id();
            $table->string('brand', 100)->index();
            $table->string('model', 160)->index();
            $table->string('capacity', 40)->nullable();
            $table->decimal('capacity_ton', 5, 2)->nullable();
            $table->string('star', 30)->nullable()->index();
            $table->string('inv_type', 40)->nullable()->index();
            $table->decimal('iseer', 6, 2)->nullable();
            $table->decimal('annual_kwh', 8, 2)->nullable();
            $table->string('approval_date', 30)->nullable();
            $table->string('valid_till', 30)->nullable();
            $table->text('family')->nullable();
            $table->timestamps();

            $table->unique(['brand', 'model']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ac_catalog_models');
    }
};
