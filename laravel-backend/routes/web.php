<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use PharIo\Manifest\AuthorCollection;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/users' , [UserController::class , 'index']);
Route::get('/login' ,[AuthController::class , 'login'] );
