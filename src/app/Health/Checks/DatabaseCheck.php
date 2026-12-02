<?php

namespace App\Health\Checks;

use App\Health\HealthCheckInterface;
use Illuminate\Support\Facades\DB;
use Throwable;

class DatabaseCheck implements HealthCheckInterface
{
    public function name(): string
    {
        return 'database';
    }

    public function check(): array
    {
        $start = microtime(true);

        try {
            DB::select('select 1');
        } catch (Throwable $e) {
            return ['ok' => false, 'meta' => ['error' => $e->getMessage()]];
        }

        return [
            'ok' => true,
            'meta' => ['latency_ms' => round((microtime(true) - $start) * 1000, 2)],
        ];
    }
}
