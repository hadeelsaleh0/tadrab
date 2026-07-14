<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\Company\CompanyController;
use App\Http\Controllers\Company\OpportunitiesController;
use App\Http\Controllers\Company\RequestsController;
use App\Http\Controllers\Company\TraineesController;
use App\Http\Controllers\Company\EvaluationsController;
use App\Http\Controllers\Company\AccountController as CompanyAccountController;
use App\Http\Controllers\Student\StudentController;
use App\Http\Controllers\Student\OpportunitiesController as StudentOpportunitiesController;
use App\Http\Controllers\Student\requetsController;
use App\Http\Controllers\University\AccountController as UniversityAccountController;
use App\Http\Controllers\University\UniversityRequestController;
use App\Http\Controllers\Common\DistinguishedController;

// ====================================
// Public Routes 
// ====================================
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [ForgotPasswordController::class, 'sendCode']);
Route::post('/verify-code', [ForgotPasswordController::class, 'verifyCode']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
Route::post('/Registration-company', [CompanyController::class, 'registration']);
Route::post('/Registration-student', [StudentController::class, 'registration']);
Route::get('/users', [UserController::class, 'index']);

// ====================================
// Protected Routes (Auth Required)
// ====================================
Route::middleware('auth:sanctum')->group(function () {
    
    // ← Logout route
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // ====================================
    // Student Routes
    // ====================================
    Route::prefix('student')->group(function () {
        Route::get('/opportunities', [StudentOpportunitiesController::class, 'getOpportunities']);
        Route::get('/application-status', [StudentOpportunitiesController::class, 'getApplicationStatus']);
        Route::post('/apply', [StudentOpportunitiesController::class, 'apply']);
        
        Route::get('/applications', [requetsController::class, 'getApplications']);
        Route::post('/upload-report', [requetsController::class, 'uploadReport']);
        Route::get('/download-report/{opportunityId}', [requetsController::class, 'downloadReport']);
        
        Route::get('/download-training-letter/{opportunityId}', [requetsController::class, 'downloadTrainingLetter']);

        // Account management routes
        Route::get('/profile', [\App\Http\Controllers\Student\AccountController::class, 'profile']);
        Route::post('/profile/update', [\App\Http\Controllers\Student\AccountController::class, 'updateProfile']);
        Route::get('/cv/download', [\App\Http\Controllers\Student\AccountController::class, 'downloadCV']);
        Route::delete('/cv', [\App\Http\Controllers\Student\AccountController::class, 'deleteCV']);
    });

    // ====================================
    // Company Routes
    // ====================================
    Route::prefix('company')->group(function () {
        Route::get('/', [CompanyController::class, 'info']);
        Route::get('account/profile', [CompanyAccountController::class, 'profile']);
        Route::post('account/update', [CompanyAccountController::class, 'updateProfile']);
        Route::get('trainees', [TraineesController::class, 'index']);
        Route::post('evaluations', [EvaluationsController::class, 'store']);
        Route::post('evaluations/{id}/update', [EvaluationsController::class, 'update']);
    });

    Route::get('/opportunities', [OpportunitiesController::class, 'index']);
    Route::post('/opportunities', [OpportunitiesController::class, 'store']);
    Route::put('/opportunities/{id}', [OpportunitiesController::class, 'update']);

    Route::get('/requests', [RequestsController::class, 'index']);
    Route::put('/requests/{id}/status', [RequestsController::class, 'updateStatus']);

    // ====================================
    // University Routes
    // ====================================
    Route::prefix('university')->group(function () {
        Route::get('/account/profile', [UniversityAccountController::class, 'profile']);
        Route::post('/account/update', [UniversityAccountController::class, 'updateProfile']);
        Route::get('/requests', [\App\Http\Controllers\University\UniversityRequestController::class, 'index']);
        Route::put('/requests/{id}/status', [\App\Http\Controllers\University\UniversityRequestController::class, 'updateStatus']);
        Route::get('/download/{type}/{applicationId}', [\App\Http\Controllers\University\UniversityRequestController::class, 'downloadFile']);
    });

    // ====================================
    // Common Routes
    // ====================================
    Route::get('distinguished', [DistinguishedController::class, 'index']);
});

Route::get('/distinguished', [\App\Http\Controllers\Common\DistinguishedController::class, 'index']);
Route::get('/student-profile/{studentId}', [\App\Http\Controllers\Common\DistinguishedController::class, 'getStudentProfile']);
Route::get('/download-cv/{studentId}', [\App\Http\Controllers\Common\DistinguishedController::class, 'downloadCV']);

