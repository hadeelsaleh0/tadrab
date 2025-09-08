<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Company\CompanyController;
use App\Http\Controllers\Student\StudentController;

Route::post('/login', [AuthController::class , 'login']);
Route::get('/users' ,[ UserController::class,'index']);
Route::post('/forgot-password', [ForgotPasswordController::class,'sendCode']);
Route::post('/verify-code', [ForgotPasswordController::class, 'verifyCode']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);

Route::post('/Registration-company',[CompanyController::class,'registration']);

Route::post('/Registration-student',[StudentController::class,'registration']);