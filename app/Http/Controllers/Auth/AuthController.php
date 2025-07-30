<?php

namespace App\Http\Controllers\Auth;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Http\Controllers\AuthenticatedSessionController as FortifyController;
use Laravel\Fortify\Http\Requests\LoginRequest;

class AuthController extends  FortifyController
{
     public function login()
    {
        if (Auth::check()) {
            return Inertia::render('Dashboard');
        }
        return Inertia::render('Auth/Login');
    }

    public function store(LoginRequest $request)
    {
        $response = parent::store($request);

        if (Auth::check()) {
            return redirect()->route('dashboard');
        } else {
            return redirect()->back();
        }
    }

    public function logout(Request $request)
    {
        Auth::logout();
        return redirect()->route('login');
    }
}
