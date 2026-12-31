<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('ac_catalog_models')) {
            Schema::table('ac_catalog_models', function (Blueprint $table) {
                if (!Schema::hasColumn('ac_catalog_models', 'source')) {
                    $table->string('source', 20)->default('bee')->index()->after('model');
                }
                if (!Schema::hasColumn('ac_catalog_models', 'condenser')) {
                    $table->string('condenser', 80)->nullable()->after('inv_type');
                }
                if (!Schema::hasColumn('ac_catalog_models', 'gas')) {
                    $table->string('gas', 40)->nullable()->after('condenser');
                }
                if (!Schema::hasColumn('ac_catalog_models', 'warranty')) {
                    $table->string('warranty')->nullable()->after('gas');
                }
            });
        }

        if (Schema::hasTable('sales')) {
            Schema::table('sales', function (Blueprint $table) {
                if (!Schema::hasColumn('sales', 'catalog_model_id')) {
                    $table->foreignId('catalog_model_id')
                        ->nullable()
                        ->after('product_id')
                        ->constrained('ac_catalog_models')
                        ->nullOnDelete();
                }
                if (!Schema::hasColumn('sales', 'quantity')) {
                    $table->unsignedInteger('quantity')->default(1)->after('serial_number');
                }
                if (!Schema::hasColumn('sales', 'srv1_reminded_at')) {
                    $table->timestamp('srv1_reminded_at')->nullable()->after('srv1_done_date');
                }
                if (!Schema::hasColumn('sales', 'srv1_feedback_sent_at')) {
                    $table->timestamp('srv1_feedback_sent_at')->nullable()->after('srv1_reminded_at');
                }
                if (!Schema::hasColumn('sales', 'srv1_confirmed')) {
                    $table->boolean('srv1_confirmed')->nullable()->after('srv1_feedback_sent_at');
                }
                if (!Schema::hasColumn('sales', 'srv2_reminded_at')) {
                    $table->timestamp('srv2_reminded_at')->nullable()->after('srv2_done_date');
                }
                if (!Schema::hasColumn('sales', 'srv2_feedback_sent_at')) {
                    $table->timestamp('srv2_feedback_sent_at')->nullable()->after('srv2_reminded_at');
                }
                if (!Schema::hasColumn('sales', 'srv2_confirmed')) {
                    $table->boolean('srv2_confirmed')->nullable()->after('srv2_feedback_sent_at');
                }
            });
        }

        if (!Schema::hasTable('service_reviews')) {
            Schema::create('service_reviews', function (Blueprint $table) {
                $table->id();
                $table->string('sale_id', 40)->index();
                $table->string('customer_id', 32)->nullable()->index();
                $table->unsignedTinyInteger('service_number');
                $table->boolean('service_done')->nullable();
                $table->unsignedTinyInteger('rating')->nullable();
                $table->text('comment')->nullable();
                $table->string('channel', 30)->default('WhatsApp');
                $table->timestamp('replied_at')->nullable();
                $table->timestamps();

                $table->foreign('sale_id')->references('id')->on('sales')->cascadeOnDelete();
                $table->foreign('customer_id')->references('id')->on('customers')->nullOnDelete();
                $table->unique(['sale_id', 'service_number']);
            });
        }

        Schema::dropIfExists('product_units');
    }

    public function down(): void
    {
        Schema::dropIfExists('service_reviews');

        if (Schema::hasTable('sales')) {
            Schema::table('sales', function (Blueprint $table) {
                $table->dropConstrainedForeignId('catalog_model_id');
                $table->dropColumn([
                    'quantity',
                    'srv1_reminded_at',
                    'srv1_feedback_sent_at',
                    'srv1_confirmed',
                    'srv2_reminded_at',
                    'srv2_feedback_sent_at',
                    'srv2_confirmed',
                ]);
            });
        }

        if (Schema::hasTable('ac_catalog_models')) {
            Schema::table('ac_catalog_models', function (Blueprint $table) {
                $table->dropColumn(['source', 'condenser', 'gas', 'warranty']);
            });
        }
    }
};
