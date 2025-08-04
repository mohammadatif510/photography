<?php

use App\Http\Controllers\AlbumController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/login', [AuthController::class, 'login']);
Route::post('/login', [AuthController::class, 'store'])->name('login');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
Route::get('/register', fn() => Inertia::render('Auth/Register'))->name('register');

Route::get('/', fn() => inertia('Home'));

Route::middleware(['auth'])->group(function () {

    Route::get('/dashboard', [DashboardController::class,'dashboard'])->name('dashboard');


    Route::controller(CustomerController::class)->group(function () {
        Route::get('/customer', 'index')->name('customer');
        Route::post('/customer', 'store')->name('customer.store');
        Route::put('/customer/{id}', 'update')->name('customer.update');
        Route::delete('/customer/{id}', 'destroy')->name('customer.destroy');
    });

    Route::controller(AlbumController::class)->group(function () {
        Route::get('/album', 'index')->name('album');
        Route::post('/album', 'store')->name('album.store');
        Route::put('/album/{id}', 'update')->name('album.update');
        Route::delete('/album/{id}', 'destroy')->name('album.destroy');
    });

});
