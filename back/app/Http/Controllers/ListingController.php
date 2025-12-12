<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;

class ListingController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->query('search');
        $location = $request->query('location', 'Nigeria');

        $listings = Listing::query()
            ->when($query, fn($q) => $q->where('title', 'like', "%$query%"))
            ->when($location, fn($q) => $q->where('location', 'like', "%$location%"))
            ->paginate(12);

        // If few results, get AI suggestions
        if ($listings->count() < 3 && $query) {
            $aiResults = \App\Services\AIListingService::fetchFromWeb($query, $location);
            return response()->json([
                'local' => $listings,
                'ai' => $aiResults,
            ]);
        }

        return response()->json(['local' => $listings]);
    }


    public function show($slug)
    {
        $listing = Listing::with('user:id,name')->where('slug', $slug)->firstOrFail();
        return response()->json($listing);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'nullable|numeric|min:0',
            'category' => 'required|string',
            'location' => 'required|string',
            'images.*' => 'image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $imagePaths = [];

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $imagePaths[] = $image->store('listings', 'public');
            }
        }

        $listing = $request->user()->listings()->create([
            ...$validated,
            'images' => $imagePaths,
            'status' => 'active',
        ]);

        return response()->json([
            'message' => 'Listing created successfully',
            'listing' => $listing,
        ], 201);
    }
    public function update(Request $request, $id)
    {
        $listing = Listing::findOrFail($id);

        if ($listing->user_id !== Auth::id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric',
            'category' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
            'status' => 'in:active,inactive',
        ]);

        $paths = $listing->images ?? [];
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $file) {
                $paths[] = $file->store('listings', 'public');
            }
        }

        $listing->update([
            ...$validated,
            'images' => $paths,
        ]);

        return response()->json(['message' => 'Listing updated', 'listing' => $listing]);
    }

    public function destroy(Request $request)
    {
        abort_if($request->user_id !== $request->user()->id, 403);
        $listing = Listing::findOrFail($request->id);

        if ($listing->user_id !== Auth::id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        if ($listing->images) {
            foreach ($listing->images as $path) {
                Storage::disk('public')->delete($path);
            }
        }

        $listing->delete();

        return response()->json(['message' => 'Listing deleted successfully']);
    }


    public function myListings(Request $request)
    {
        return $request->user()
            ->listings()
            ->latest()
            ->paginate(10);
    }

    public function updateStatus(Request $request)
    {
        abort_if($request->user_id !== $request->user()->id, 403);

        $request->validate([
            'status' => 'required|in:active,sold,inactive',
        ]);

        $request->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Listing status updated',
            'listing' => $request,
        ]);
    }


}
