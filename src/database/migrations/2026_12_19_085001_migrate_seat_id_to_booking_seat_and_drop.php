<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Переносим старые seat_id в pivot booking_seat
        DB::table('bookings')
            ->whereNotNull('seat_id')
            ->orderBy('id')
            ->chunk(100, function ($bookings) {
                foreach ($bookings as $booking) {
                    DB::table('booking_seat')->insertOrIgnore([
                        'booking_id' => $booking->id,
                        'seat_id' => $booking->seat_id,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            });

        // 2. Дропаем seat_id из bookings
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropForeign(['seat_id']);
            $table->dropColumn('seat_id');
        });
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->foreignId('seat_id')->nullable()->constrained()->after('building_id');
        });
    }
};
