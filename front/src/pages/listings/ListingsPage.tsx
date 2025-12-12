import { useState } from "react";
import { useListings } from "../../hooks/useListings";
import Loader from "../../components/ui/Loader";
import type { Listing } from "../../types/listing";
import FilterBar from "../../components/listings/FilterBar";
import ListingCard from "../../components/listings/ListingCard";

export default function ListingsPage() {
    const [filters, setFilters] = useState<Record<string, any>>({});
    const { data, isLoading, isError } = useListings(filters);

    if (isLoading) return <Loader />;
    if (isError) return <p className="text-error">Failed to load listings</p>;

    const listings: Listing[] = data?.data || [];

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-4">Marketplace</h1>
            <FilterBar onFilter={setFilters} />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                <p>listings here</p>
                {listings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                ))}
            </div>
        </div>
    );
}
