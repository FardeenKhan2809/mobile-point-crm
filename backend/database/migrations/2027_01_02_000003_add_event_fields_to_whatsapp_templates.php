<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('whatsapp_templates', function (Blueprint $table) {
            if (!Schema::hasColumn('whatsapp_templates', 'event_key')) {
                $table->string('event_key', 50)->nullable()->index();
            }
            if (!Schema::hasColumn('whatsapp_templates', 'is_active')) {
                $table->boolean('is_active')->default(false);
            }
            if (!Schema::hasColumn('whatsapp_templates', 'lead_days')) {
                $table->integer('lead_days')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('whatsapp_templates', function (Blueprint $table) {
            foreach (['event_key', 'is_active', 'lead_days'] as $col) {
                if (Schema::hasColumn('whatsapp_templates', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
