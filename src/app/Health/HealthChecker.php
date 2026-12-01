<?php

namespace App\Health;

use Illuminate\Support\Facades\Log;
use Throwable;

class HealthChecker
{
    /**
     * @param  array<int, class-string<HealthCheckInterface>>  $checks
     */
    public function __construct(private array $checks) {}

    public function run(): array
    {
        $results = [];
        $overall = 'ok';

        foreach ($this->checks as $class) {
            /** @var HealthCheckInterface $check */
            $check = app($class);
            $name = $check->name();

            try {
                $r = $check->check();
                $results[$name] = [
                    'status' => $r['ok'] ? 'ok' : 'fail',
                    'meta'   => $r['meta'] ?? [],
                ];
                if (!$r['ok']) {
                    $overall = 'fail';
                }
            } catch (Throwable $e) {
                Log::warning("health check failed: {$name}", ['exception' => $e]);
                $results[$name] = [
                    'status' => 'error',
                    'meta'   => ['error' => $e->getMessage()],
                ];
                $overall = 'fail';
            }
        }

        return [
            'status'    => $overall,
            'timestamp' => now()->toIso8601String(),
            'checks'    => $results,
        ];
    }
}