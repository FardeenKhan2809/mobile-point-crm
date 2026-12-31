<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('code', 20)->unique()->nullable()->after('id');
            $table->string('phone', 40)->nullable()->after('email');
            $table->string('status', 20)->default('Active')->after('password');
            $table->string('preset', 30)->default('support')->after('status');
            $table->json('permissions')->nullable()->after('preset');
            $table->timestamp('last_login_at')->nullable()->after('permissions');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['code', 'phone', 'status', 'preset', 'permissions', 'last_login_at']);
        });
    }
};
