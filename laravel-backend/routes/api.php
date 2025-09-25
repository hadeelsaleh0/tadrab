<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Company\CompanyController;
use App\Http\Controllers\Student\StudentController;
use App\Http\Controllers\Company\OpportunitiesController;
use App\Http\Controllers\Company\RequestsController;

Route::post('/login', [AuthController::class , 'login']);
Route::get('/users' ,[ UserController::class,'index']);
Route::post('/forgot-password', [ForgotPasswordController::class,'sendCode']);
Route::post('/verify-code', [ForgotPasswordController::class, 'verifyCode']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
Route::post('/Registration-company',[CompanyController::class,'registration']);
Route::post('/Registration-student',[StudentController::class,'registration']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/opportunities', [OpportunitiesController::class, 'index']);
    Route::post('/opportunities', [OpportunitiesController::class, 'store']);
    Route::put('/opportunities/{id}', [OpportunitiesController::class, 'update']);
    Route::get('/company', [CompanyController::class, 'info']);
    Route::get('/requests', [RequestsController::class, 'index']);
});