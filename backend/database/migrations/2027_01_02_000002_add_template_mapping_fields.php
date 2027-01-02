<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('whatsapp_templates', 'variable_map')) {
            Schema::table('whatsapp_templates', function (Blueprint $table) {
                $table->json('variable_map')->nullable();
            });
        }
        Schema::table('automations', function (Blueprint $table) {
            if (!Schema::hasColumn('automations', 'template_name')) {
                $table->string('template_name')->nullable();
            }
            if (!Schema::hasColumn('automations', 'template_lang')) {
                $table->string('template_lang', 20)->nullable();
            }
            if (!Schema::hasColumn('automations', 'variable_map')) {
                $table->json('variable_map')->nullable();
            }
        });
    }

    public function down(): void
    {
        if (Schema::hasColumn('whatsapp_templates', 'variable_map')) {
            Schema::table('whatsapp_templates', function (Blueprint $table) {
                $table->dropColumn('variable_map');
            });
        }
        Schema::table('automations', function (Blueprint $table) {
            foreach (['template_name', 'template_lang', 'variable_map'] as $col) {
                if (Schema::hasColumn('automations', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
