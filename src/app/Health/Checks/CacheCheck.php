<?php

namespace App\Health\Checks;

use App\Health\HealthCheckInterface;
use Illuminate\Support\Facades\Cache;
use Throwable;

class CacheCheck implements HealthCheckInterface
{
    public function name(): string
    {
        return 'cache';
    }

    public function check(): array
    {
        $key = 'health_probe_' . bin2hex(random_bytes(4));

        try {
            Cache::put($key, '1', 5);
            $ok = Cache::get($key) === '1';
            Cache::forget($key);
        } catch (Throwable $e) {
            return ['ok' => false, 'meta' => ['error' => $e->getMessage()]];
        }

        return ['ok' => $ok];
    }
}