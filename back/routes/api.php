<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ListingController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\ProfileController;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/listings', [ListingController::class, 'index']);
Route::get('/listings/{slug}', [ListingController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::post('/listings', [ListingController::class, 'store']);
    Route::post('/listings/{id}', [ListingController::class, 'update']);
    Route::delete('/listings/{id}', [ListingController::class, 'destroy']);

    Route::get('/my-listings', [ListingController::class, 'myListings']);
    Route::patch('/listings/{slug}/status', [ListingController::class, 'updateStatus']);
    Route::delete('/listings', [ListingController::class, 'destroy']);

    Route::get('/conversations', [MessageController::class, 'conversations']);
    Route::get('/conversations/{partnerId}', [MessageController::class, 'conversation']);
    Route::post('/messages', [MessageController::class, 'send']);
    Route::post('/conversations/{partnerId}/read', [MessageController::class, 'markRead']);
    Route::delete('/messages/{message}', [MessageController::class, 'destroy']);

    Route::get('/me', [ProfileController::class, 'me']);
    Route::post('/me', [ProfileController::class, 'update']);
});

Route::get('/categories', function () {
    return response()->json(Category::select('id', 'name', 'slug')->get());
});

Route::get('/users/{id}', [ProfileController::class, 'show']);