<?php

use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('WelcomePage');
})->name('home');

Route::middleware('guest')->group(function () {
    Route::prefix('register')->group(function () {
        Route::get('/', [RegisteredUserController::class, 'create'])->name('create');
        Route::post('/', [RegisteredUserController::class, 'store'])->name('store');
    });

});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::prefix('balance')->group(function () {
        Route::post('/topup', [PaymentController::class, 'topup'])->name('balance.topup');
    });

    Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');

});

Route::middleware(['auth', 'verified', 'throttle:60,1'])->group(function () {
    Route::get('/api/user/balance', function () {
        return response()->json([
            'balance' => auth()->user()->balance,
        ]);
    })->name('api.user.balance');
});
