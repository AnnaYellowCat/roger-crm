<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $stats = [
            'active_bookings' => $user->bookings()->where('status', 'active')->count(),
            'total_bookings' => $user->bookings()->count(),
            'cancelled_bookings' => $user->bookings()->where('status', 'cancelled')->count(),
            'balance' => $user->balance,
            'pending_payments' => $user->bookings()
                ->where('status', 'active')
                ->where('payment_status', 'pending')
                ->sum('total_price'),
            'total_spent' => $user->bookings()
                ->where('payment_status', 'paid')
                ->sum('total_price'),
        ];

        $transactions = $user->transactions()->with('booking.building')->latest()->limit(5)->get();

        return Inertia::render('ProfilePage', [
            'user' => $user,
            'stats' => $stats,
            'recentTransactions' => $transactions,
        ]);
    }
}
