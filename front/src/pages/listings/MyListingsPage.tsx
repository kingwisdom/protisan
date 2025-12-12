import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteListing, fetchListings } from "../../services/listingService";
import { toast } from "sonner";
import Loader from "../../components/ui/Loader";
import type { Listing } from "../../types/listing";
import Button from "../../components/ui/Button";

export default function MyListingsPage() {
    const queryClient = useQueryClient();

    const { data, isLoading, isError } = useQuery({
        queryKey: ["my-listings"],
        queryFn: () => fetchListings({ mine: true }),
    });

    const mutation = useMutation({
        mutationFn: (id: number) => deleteListing(id),
        onSuccess: () => {
            toast.success("Listing deleted");
            queryClient.invalidateQueries({ queryKey: ["my-listings"] });
        },
        onError: () => toast.error("Failed to delete listing"),
    });

    if (isLoading) return <Loader />;
    if (isError) return <p className="text-error">Failed to load listings</p>;

    const listings: Listing[] = data?.data || [];

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-6">My Listings</h1>

            {listings.length === 0 ? (
                <p className="text-gray-500">You haven’t posted any listings yet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {listings.map((listing) => (
                        <div key={listing.id} className="card bg-base-100 shadow-md">
                            <figure>
                                <img
                                    src={
                                        listing.images?.[0]
                                            ? `/storage/${listing.images[0]}`
                                            : "/no-image.png"
                                    }
                                    alt={listing.title}
                                    className="h-48 w-full object-cover"
                                />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{listing.title}</h2>
                                <p className="text-gray-500 line-clamp-2">{listing.description}</p>
                                <div className="flex justify-between mt-3">
                                    <Button
                                        className="btn-outline btn-sm"
                                        onClick={() => mutation.mutate(listing.id)}
                                        loading={mutation.isPending}
                                    >
                                        Delete
                                    </Button>
                                    <Button className="btn-primary btn-sm">Edit</Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
