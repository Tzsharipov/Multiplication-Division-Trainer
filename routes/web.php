<?php
//
//use Illuminate\Foundation\Application;
//use Illuminate\Support\Facades\Route;
//use Inertia\Inertia;
//
//Route::get('/', function () {
//    return Inertia::render('Welcome', [
//        'canLogin' => Route::has('login'),
//        'canRegister' => Route::has('register'),
//        'laravelVersion' => Application::VERSION,
//        'phpVersion' => PHP_VERSION,
//    ]);
//});
//
//Route::middleware([
//    'auth:sanctum',
//    config('jetstream.auth_session'),
//    'verified',
//])->group(function () {
//    Route::get('/dashboard', function () {
//        return Inertia::render('Dashboard');
//    })->name('dashboard');
//});
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Главная Home
Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

// Умножение столбиком
Route::get('/trainer/multiplication', function () {
    return Inertia::render('Trainer/Multiplication');
})->name('trainer.multiplication');

// Деление уголком
Route::get('/division', function () {
    return Inertia::render('Trainer/Division');
})->name('trainer.division');
