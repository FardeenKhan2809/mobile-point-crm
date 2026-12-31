<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->string('id', 32)->primary();
            $table->string('name');
            $table->string('phone', 40)->index();
            $table->string('alt_phone', 40)->nullable();
            $table->text('address')->nullable();
            $table->string('landmark')->nullable();
            $table->string('locality', 120)->nullable()->index();
            $table->string('pincode', 20)->nullable();
            $table->boolean('active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('products', function (Blueprint $table) {
            $table->string('id', 32)->primary();
            $table->string('brand', 80)->index();
            $table->string('model', 120);
            $table->string('name');
            $table->string('capacity', 40)->nullable();
            $table->string('star', 40)->nullable();
            $table->string('inv_type', 60)->nullable();
            $table->string('condenser', 80)->nullable();
            $table->string('gas', 40)->nullable();
            $table->string('warranty')->nullable();
            $table->timestamps();
        });

        Schema::create('product_units', function (Blueprint $table) {
            $table->id();
            $table->string('product_id', 32)->index();
            $table->string('serial_number', 120)->unique();
            $table->string('status', 30)->default('In stock')->index();
            $table->timestamps();

            $table->foreign('product_id')->references('id')->on('products')->cascadeOnDelete();
        });

        Schema::create('sales', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('invoice_id', 40)->nullable()->index();
            $table->string('customer_id', 32)->nullable()->index();
            $table->string('cust_name');
            $table->string('cust_phone', 40)->nullable();
            $table->string('cust_alt_phone', 40)->nullable();
            $table->text('cust_address')->nullable();
            $table->string('cust_landmark')->nullable();
            $table->string('cust_locality', 120)->nullable();
            $table->string('cust_pincode', 20)->nullable();
            $table->string('product_id', 32)->nullable()->index();
            $table->string('brand', 80);
            $table->string('model', 120);
            $table->string('serial_number', 120)->index();
            $table->date('sale_date')->index();
            $table->string('shop_name')->nullable();
            $table->date('install_date')->nullable();
            $table->date('srv1_date')->nullable()->index();
            $table->string('srv1_status', 30)->default('Upcoming');
            $table->date('srv1_done_date')->nullable();
            $table->date('srv2_date')->nullable()->index();
            $table->string('srv2_status', 30)->default('Upcoming');
            $table->date('srv2_done_date')->nullable();
            $table->string('technician')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->foreign('customer_id')->references('id')->on('customers')->nullOnDelete();
            $table->foreign('product_id')->references('id')->on('products')->nullOnDelete();
        });

        Schema::create('sale_images', function (Blueprint $table) {
            $table->id();
            $table->string('sale_id', 40)->index();
            $table->string('path');
            $table->string('original_name')->nullable();
            $table->string('mime_type', 80)->nullable();
            $table->unsignedInteger('size')->nullable();
            $table->timestamps();

            $table->foreign('sale_id')->references('id')->on('sales')->cascadeOnDelete();
        });

        Schema::create('invoices', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('sale_id', 40)->nullable()->index();
            $table->string('customer_id', 32)->nullable()->index();
            $table->date('invoice_date')->index();
            $table->string('shop_name')->nullable();
            $table->string('brand', 80);
            $table->string('model', 120);
            $table->string('serial_number', 120);
            $table->string('payment_method', 40)->default('UPI');
            $table->date('srv1_date')->nullable();
            $table->date('srv2_date')->nullable();
            $table->timestamps();

            $table->foreign('sale_id')->references('id')->on('sales')->cascadeOnDelete();
            $table->foreign('customer_id')->references('id')->on('customers')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
        Schema::dropIfExists('sale_images');
        Schema::dropIfExists('sales');
        Schema::dropIfExists('product_units');
        Schema::dropIfExists('products');
        Schema::dropIfExists('customers');
    }
};
