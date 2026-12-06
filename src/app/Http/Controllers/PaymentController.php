<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PaymentController extends Controller
{
    public function topup(Request $request)
    {
        $request->validate([
            'amount' => 'required|numeric|min:100|max:50000',
            'description' => 'nullable|string|max:255',
        ]);

        $user = Auth::user();

        try {
            $user->deposit($request->amount, $request->description ?: 'Пополнение баланса');

            return back()->with('success', "Баланс успешно пополнен на {$request->amount} ₽");
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
