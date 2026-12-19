<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MapController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('WelcomePage');
})->name('home');

Route::middleware('guest')->group(function () {
    Route::prefix('register')->group(function () {
        Route::get('/', [RegisteredUserController::class, 'create'])->name('create');
        Route::post('/', [RegisteredUserController::class, 'store'])->name('store');
    });

    Route::prefix('login')->group(function () {
        Route::get('/', [AuthenticatedSessionController::class, 'create'])->name('create');
        Route::post('/', [AuthenticatedSessionController::class, 'store'])->name('store');
    });
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::prefix('balance')->group(function () {
        Route::get('/', [PaymentController::class, 'index'])->name('balance.index');
        Route::post('/topup', [PaymentController::class, 'topup'])->name('balance.topup');
    });

    Route::prefix('transactions')->group(function () {
        Route::get('/', [TransactionController::class, 'index'])->name('transactions.index');
    });

    Route::prefix('bookings')->group(function () {
        Route::get('/', [BookingController::class, 'index'])->name('bookings.index');
        Route::post('/', [BookingController::class, 'store'])->name('bookings.store');
        Route::delete('/{booking}', [BookingController::class, 'destroy'])->name('bookings.destroy');
        Route::post('/{booking}/pay', [BookingController::class, 'pay'])->name('bookings.pay');
    });

    Route::get('/map', [MapController::class, 'index'])->name('map');

    Route::prefix('buildings')->group(function () {
        Route::post('/', [MapController::class, 'store'])->name('buildings.store');
        Route::put('/{building}', [MapController::class, 'update'])->name('buildings.update');
        Route::patch('/{building}/position', [MapController::class, 'updatePosition'])->name('buildings.position.update');
        Route::delete('/{building}', [MapController::class, 'destroy'])->name('buildings.destroy');
        Route::get('/{building}/occupied-cottage-periods', [BookingController::class, 'getOccupiedCottagePeriods'])->name('buildings.occupied-cottage-periods');
        Route::get('/{building}/occupied-gazebo-periods', [BookingController::class, 'getOccupiedGazeboPeriods'])->name('buildings.occupied-gazebo-periods');
        Route::get('/{building}/occupied-pool-periods', [BookingController::class, 'getOccupiedPoolPeriods'])->name('buildings.occupied-pool-periods');
    });

    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index');

    Route::get('/profile/balance', function () {
        /** @var \App\Models\User|null $user */
        $user = Auth::user();

        return response()->json([
            'balance' => $user?->balance,
        ]);
    })->name('profile.balance');
});

Route::middleware(['auth', 'verified', 'throttle:60,1'])->group(function () {
    Route::get('/api/user/balance', function () {
        /** @var \App\Models\User|null $user */
        $user = Auth::user();

        return response()->json([
            'balance' => $user?->balance,
        ]);
    })->name('api.user.balance');
});
