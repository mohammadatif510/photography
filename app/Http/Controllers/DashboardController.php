<?php

namespace App\Http\Controllers;

use App\Models\Album;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $customers = User::count();
        $albumCount = Album::count();
        return Inertia::render('Dashboard', [
            'customers' => $customers,
            'albumCount' => $albumCount,
        ]);
    }
}
