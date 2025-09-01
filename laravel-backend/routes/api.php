<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ForgotPasswordController;



Route::post('/login', [AuthController::class , 'login']);
Route::get('/users' ,[ UserController::class,'index']);
Route::post('/forgot-password', [ForgotPasswordController::class,'sendCode']);
Route::post('/verify-code', [ForgotPasswordController::class, 'verifyCode']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);