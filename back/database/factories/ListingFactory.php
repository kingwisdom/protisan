<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;
use Illuminate\Support\Arr;

class ListingFactory extends Factory
{
    public function definition(): array
    {
        $categories = ['Vehicles', 'Property', 'Electronics', 'Fashion', 'Training', 'Artisans'];
        $locations = ['Lagos', 'Abuja', 'Ibadan', 'Port Harcourt', 'Kano', 'Enugu'];

        return [
            'user_id' => User::inRandomOrder()->first()->id ?? User::factory(),
            'title' => ucfirst($this->faker->words(3, true)),
            'description' => $this->faker->paragraph(3),
            'price' => $this->faker->numberBetween(10000, 5000000),
            'category' => Arr::random($categories),
            'location' => Arr::random($locations),
            'images' => json_encode([
                "listings/sample-" . $this->faker->numberBetween(1, 6) . ".jpg",
            ]),
            'status' => 'active',
        ];
    }
}
