<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $authUser = Auth::user();

        $query = $authUser->transactions();

        if ($request->has('type') && $request->type) {
            $query->where('type', $request->type);
        }

        $sortField = $request->input('sort', 'created_at');
        $sortDirection = $request->input('direction', 'desc');
        $query->orderBy($sortField, $sortDirection);

        $transactions = $query->paginate(50);

        $stats = [
            'total_count' => $authUser->transactions()->count(),
            'positive_amount' => $authUser->transactions()->where('amount', '>', 0)->sum('amount'),
            'negative_amount' => $authUser->transactions()->where('amount', '<', 0)->sum('amount'),
        ];

        $types = Transaction::select('type')->distinct()->pluck('type');

        return Inertia::render('TransactionsPage', [
            'transactions' => $transactions,
            'stats' => $stats,
            'filters' => $request->only(['type', 'sort', 'direction']),
            'types' => $types,
            'currentBalance' => $authUser->balance,
        ]);
    }
}
