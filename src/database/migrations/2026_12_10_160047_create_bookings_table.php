<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('bookings')) {
            Schema::create('bookings', function (Blueprint $table) {
                $table->id();

                $table->foreignId('user_id')->constrained()->onDelete('cascade');
                $table->foreignId('building_id')->constrained()->onDelete('cascade');
                $table->foreignId('seat_id')->constrained()->onDelete('cascade');

                $table->unsignedBigInteger('offer_id')->nullable();

                $table->dateTime('booking_date');
                $table->dateTime('booking_end_date');

                $table->decimal('total_price', 10, 2);
                $table->decimal('original_price', 10, 2)->default(0);
                $table->decimal('discount_amount', 10, 2)->default(0);

                $table->enum('status', ['active', 'completed', 'cancelled'])->default('active');
                $table->string('payment_status')->default('pending');
                $table->decimal('amount_paid', 10, 2)->default(0);

                $table->string('cancellation_reason')->nullable();
                $table->timestamp('cancelled_at')->nullable();
                $table->timestamp('paid_at')->nullable();
                $table->timestamp('refunded_at')->nullable();
                $table->decimal('refund_amount', 10, 2)->default(0);
                $table->boolean('is_refundable')->default(true);
                $table->timestamp('refund_deadline')->nullable();

                $table->timestamps();

                $table->index(['status', 'cancelled_at']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
