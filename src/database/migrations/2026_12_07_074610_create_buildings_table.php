<?php

use App\Enums\BuildingType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('buildings', function (Blueprint $table) {
            $table->id();

            $table->enum('type', BuildingType::all());

            $table->string('name');
            $table->text('description')->nullable();

            $table->decimal('price_per_night', 10, 2)->default(0);
            $table->decimal('price_per_hour', 10, 2)->default(0);

            $table->unsignedInteger('capacity')->default(1);

            $table->decimal('left_position', 10, 2)->nullable();
            $table->decimal('top_position', 10, 2)->nullable();

            $table->boolean('is_available')->default(true);

            $table->json('images')->nullable();

            $table->text('deletion_reason')->nullable();

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('buildings');
    }
};
