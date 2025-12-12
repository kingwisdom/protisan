import MyListingCard from "../components/listings/MyListingCard";
import { useMyListings } from "../hooks/useMyListings";

export default function MyListings() {
    const { data, isLoading, updateStatus, deleteListing } = useMyListings();

    if (isLoading) {
        return <p className="text-center p-10">Loading your listings...</p>;
    }

    const listings = data?.data ?? [];

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">My Listings</h1>

            {listings.length === 0 ? (
                <p>No listings yet.</p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((listing: any) => (
                        <MyListingCard
                            key={listing.id}
                            listing={listing}
                            onStatusChange={(status) =>
                                updateStatus({ id: listing.id, status })
                            }
                            onDelete={() => deleteListing(listing.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
