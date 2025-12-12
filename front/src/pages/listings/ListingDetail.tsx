import { useQuery } from "@tanstack/react-query";
import type { Listing } from "../../types/listing";
import { ArrowLeft, MapPin, Tag, User } from "lucide-react";
import { Link, useParams } from "react-router";
import { fetchListingById } from "../../services/listingService";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export default function ListingDetail() {
    const { slug } = useParams<{ slug: string }>();

    // console.log("Slug:", slug);
    const { data: listing, isLoading, isError } = useQuery<Listing>({
        queryKey: ["listing", slug],
        queryFn: () => fetchListingById(slug),
        enabled: !!slug,
    });

    if (isLoading) return <Loader />;
    if (isError || !listing)
        return (
            <div className="p-6 text-center">
                <p className="text-error">Listing not found.</p>
                <Link to="/listings" className="link link-primary">
                    Back to Listings
                </Link>
            </div>
        );

    const images = JSON.parse(listing.images || "[]") || [];
    const imageBase = "/storage/";

    return (
        <div className="container mx-auto px-4 py-6">
            <Link to="/listings" className="flex items-center gap-2 text-primary mb-4">
                <ArrowLeft size={18} /> Back to Listings
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Image Gallery */}
                <div>
                    <img
                        src={images[0] ? imageBase + images[0] : "/no-image.png"}
                        alt={listing.title}
                        className="w-full h-80 object-cover rounded-xl shadow-md"
                    />
                    {images.length > 1 && (
                        <div className="mt-3 flex gap-2 overflow-x-auto">
                            {images.map((img: any, i: any) => (
                                <img
                                    key={i}
                                    src={imageBase + img}
                                    alt={`Image ${i + 1}`}
                                    className="h-20 w-24 object-cover rounded-lg border hover:scale-105 transition"
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Listing Details */}
                <div>
                    <h1 className="text-2xl font-bold">{listing.title}</h1>
                    <div className="mt-2 text-gray-500 flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1">
                            <MapPin size={16} /> {listing.location || "N/A"}
                        </span>
                        <span className="flex items-center gap-1">
                            <Tag size={16} /> {listing.category || "Uncategorized"}
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="text-3xl font-semibold text-primary">
                            ₦{listing.price?.toLocaleString() || "—"}
                        </p>
                    </div>

                    <p className="mt-4 text-gray-700 leading-relaxed">
                        {listing.description || "No description provided."}
                    </p>

                    {/* Seller Info */}
                    <div className="mt-6 p-4 bg-base-200 rounded-xl flex items-center gap-3">
                        <User size={36} className="text-gray-500" />
                        <div>
                            <h3 className="font-semibold">{listing.user?.name || "Seller"}</h3>
                            <p className="text-sm text-gray-500">Verified Seller</p>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <Button className="btn-primary flex-1">Contact Seller</Button>
                        <Button className="btn-outline flex-1">Save Listing</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
