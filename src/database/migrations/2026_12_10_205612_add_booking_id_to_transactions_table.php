<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            if (! Schema::hasColumn('transactions', 'booking_id')) {
                $table->foreignId('booking_id')
                    ->nullable()
                    ->after('user_id')
                    ->constrained()
                    ->onDelete('set null');

                $table->index(['booking_id', 'status']);
            }
        });
    }

    public function down(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropForeign(['booking_id']);
            $table->dropIndex(['booking_id', 'status']);
            $table->dropColumn('booking_id');
        });
    }
};
