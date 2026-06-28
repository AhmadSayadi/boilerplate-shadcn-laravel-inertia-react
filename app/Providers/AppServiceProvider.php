<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Log Viewer - restrict to super-admin only
        \Opcodes\LogViewer\Facades\LogViewer::auth(function ($request) {
            return $request->user()?->hasRole('super-admin');
        });
    }
}
