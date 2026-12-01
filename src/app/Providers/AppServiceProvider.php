<?php

namespace App\Providers;

use App\Health\HealthChecker;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(HealthChecker::class, fn () =>
            new HealthChecker(config('health.checks', []))
        );
    }

    public function boot(): void
    {
        //
    }
}