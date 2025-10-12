<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Company\CompanyController;
use App\Http\Controllers\Student\StudentController;
use App\Http\Controllers\Company\OpportunitiesController;
use App\Http\Controllers\Company\RequestsController;
use App\Http\Controllers\Company\DistinguishedController;
use App\Http\Controllers\Student\OpportunitiesController as StudentOpportunitiesController;
use App\Http\Controllers\Student\requetsController;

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
    Route::put('/requests/{id}/status', [RequestsController::class, 'updateStatus']);
    Route::get('/company/trainees', [\App\Http\Controllers\Company\TraineesController::class, 'index']);
    Route::post('/company/evaluations', [\App\Http\Controllers\Company\EvaluationsController::class, 'store']);
    Route::post('/company/evaluations/{id}/update', [\App\Http\Controllers\Company\EvaluationsController::class, 'update']);
    Route::get('/company/distinguished', [DistinguishedController::class, 'index']);    
    Route::get('/company/account/profile', [\App\Http\Controllers\Company\AccountController::class, 'profile']);
    Route::post('/company/account/update', [\App\Http\Controllers\Company\AccountController::class, 'updateProfile']);
});


Route::get('/student/opportunities', [StudentOpportunitiesController::class, 'index']);

Route::get('/student/opportunities/filter', [StudentOpportunitiesController::class, 'getOpportunities']);



Route::post('/student/apply', [StudentOpportunitiesController::class, 'apply']);

Route::get('/student/applications', [requetsController::class, 'getApplications']);
Route::middleware('auth:sanctum')->group(function () {
    // مسارات الجامعة
    Route::get('university/account/profile', [App\Http\Controllers\University\AccountController::class, 'profile']);
    Route::post('university/account/update', [App\Http\Controllers\University\AccountController::class, 'updateProfile']);
});