<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;


class QuizController extends Controller
{
    public function index()
    {
        return inertia('quiz/index');
    }
    public function storeResult(Request $request)
    {

        $validated = $request->validate([
            'score' => 'required|integer|min:0',
        ]);


        $user = Auth::user();


        $user->increment('experience_points', $validated['score']);


        return Redirect::route('dashboard')->with('success', 'Selamat! Poin berhasil ditambahkan.');
    }
}
