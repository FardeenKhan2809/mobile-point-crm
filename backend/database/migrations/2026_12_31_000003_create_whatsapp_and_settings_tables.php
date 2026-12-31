<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('automations', function (Blueprint $table) {
            $table->string('id', 32)->primary();
            $table->string('name');
            $table->string('trigger_event');
            $table->string('channel', 40)->default('WhatsApp');
            $table->unsignedInteger('lead_days')->default(0);
            $table->boolean('enabled')->default(true);
            $table->unsignedInteger('sent_count')->default(0);
            $table->text('body');
            $table->timestamps();
        });

        Schema::create('whatsapp_templates', function (Blueprint $table) {
            $table->string('id', 60)->primary();
            $table->string('name')->unique();
            $table->string('category', 30)->default('UTILITY');
            $table->string('status', 30)->default('PENDING');
            $table->string('language', 20)->default('en_US');
            $table->string('header')->nullable();
            $table->text('body');
            $table->string('footer')->nullable();
            $table->json('buttons')->nullable();
            $table->timestamps();
        });

        Schema::create('whatsapp_campaigns', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('name');
            $table->string('template_id', 60)->nullable();
            $table->string('template_name')->nullable();
            $table->string('audience')->nullable();
            $table->unsignedInteger('sent_count')->default(0);
            $table->unsignedInteger('delivered_count')->default(0);
            $table->unsignedInteger('read_count')->default(0);
            $table->unsignedInteger('reply_count')->default(0);
            $table->string('status', 30)->default('Completed');
            $table->string('created_label', 60)->nullable();
            $table->timestamps();

            $table->foreign('template_id')->references('id')->on('whatsapp_templates')->nullOnDelete();
        });

        Schema::create('whatsapp_messages', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('customer_id', 32)->nullable()->index();
            $table->string('sale_id', 40)->nullable()->index();
            $table->string('channel', 30)->default('WhatsApp');
            $table->string('template_name')->nullable();
            $table->string('recipient_phone', 40)->nullable();
            $table->date('sent_date')->nullable()->index();
            $table->string('status', 30)->default('Delivered');
            $table->string('provider_message_id')->nullable();
            $table->string('mode', 20)->default('mock');
            $table->text('body');
            $table->timestamps();

            $table->foreign('customer_id')->references('id')->on('customers')->nullOnDelete();
            $table->foreign('sale_id')->references('id')->on('sales')->nullOnDelete();
        });

        Schema::create('activity_feeds', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->text('title');
            $table->string('time_label', 60)->nullable();
            $table->string('category', 40)->default('system');
            $table->string('target_path')->nullable();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('notification_reads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('notification_key', 120);
            $table->timestamp('read_at')->useCurrent();
            $table->unique(['user_id', 'notification_key']);
        });

        Schema::create('store_settings', function (Blueprint $table) {
            $table->id();
            $table->string('theme', 20)->default('light');
            $table->string('store_name')->default('Mobile Point AC Care');
            $table->text('branches')->nullable();
            $table->text('address')->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('email')->nullable();
            $table->string('gstin', 40)->nullable();
            $table->unsignedInteger('srv1_days')->default(120);
            $table->unsignedInteger('srv2_days')->default(330);
            $table->unsignedInteger('lead_days')->default(14);
            $table->timestamps();
        });

        Schema::create('whatsapp_settings', function (Blueprint $table) {
            $table->id();
            $table->boolean('connected')->default(false);
            $table->string('mode', 20)->default('mock');
            $table->string('endpoint')->default('https://graph.facebook.com/v19.0');
            $table->text('api_key')->nullable();
            $table->string('waba_id', 80)->nullable();
            $table->string('phone_number_id', 80)->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('display_name')->nullable();
            $table->string('category')->nullable();
            $table->string('locality')->nullable();
            $table->boolean('verified')->default(false);
            $table->string('quality_rating', 30)->default('HIGH');
            $table->string('daily_limit', 60)->default('10,000 / day (Tier 2)');
            $table->string('status', 30)->default('Active');
            $table->timestamp('last_sync_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('whatsapp_settings');
        Schema::dropIfExists('store_settings');
        Schema::dropIfExists('notification_reads');
        Schema::dropIfExists('activity_feeds');
        Schema::dropIfExists('whatsapp_messages');
        Schema::dropIfExists('whatsapp_campaigns');
        Schema::dropIfExists('whatsapp_templates');
        Schema::dropIfExists('automations');
    }
};
