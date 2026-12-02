<?php

namespace App\Health;

interface HealthCheckInterface
{
    public function name(): string;

    /**
     * @return array{ok: bool, meta?: array<string, mixed>}
     */
    public function check(): array;
}
