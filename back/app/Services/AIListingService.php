<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class AIListingService
{
    public static function fetchFromWeb(string $query, string $location = 'Nigeria'): array
    {
        $apiKey = env('OPENAI_API_KEY');

        $prompt = "Find current marketplace listings for '{$query}' in {$location}. 
        Include only real products from Nigerian marketplaces. 
        Return in valid JSON array format with fields: title, price, location, link, and image.";

        try {
            $response = Http::withToken($apiKey)->post('https://api.openai.com/v1/responses', [
                'model' => 'gpt-4o-mini',
                'input' => $prompt,
            ]);

            $data = $response->json();

            // Extract structured data safely
            $jsonText = $data['output'][0]['content'][0]['text'] ?? null;
            if (!$jsonText) {
                return [];
            }

            $results = json_decode($jsonText, true);
            return is_array($results) ? $results : [];
        } catch (\Exception $e) {
            \Log::error('AIListingService error: ' . $e->getMessage());
            return [];
        }
    }
}
