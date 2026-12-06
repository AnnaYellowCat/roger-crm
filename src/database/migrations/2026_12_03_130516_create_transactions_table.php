<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            // $table->foreignId('booking_id')->nullable()->constrained()->onDelete('set null');
            $table->decimal('amount', 10, 2);
            $table->string('type'); // 'topup', 'payment', 'refund', 'compensation'
            $table->string('status')->default('completed'); // 'pending', 'completed', 'failed', 'cancelled'
            $table->text('description')->nullable();
            $table->json('metadata')->nullable(); // Для хранения доп. данных
            $table->timestamps();

            $table->index(['user_id', 'type']);
            // $table->index(['booking_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
