
import { MapPin, Tag } from "lucide-react";
import type { Listing } from "../../types/listing";
import Card from "../ui/Card";
import { Link } from "react-router";

interface Props {
    listing: Listing;
}

export default function ListingCard({ listing }: Props) {
    const image = JSON.parse(listing.images || "[]")?.[0]
        ? `/storage/${listing.images[0]}`
        : "https://www.freeiconspng.com/uploads/no-image-icon-15.png";


    return (
        <>
            <div className="shadow-md hover:shadow-lg transition rounded-xl overflow-hidden">
                <img src={image} alt={listing.title} className="h-48 w-full object-cover" />

                <div className="p-4">
                    <h3 className="font-semibold text-lg truncate text-black"><Link to={`/listing/${listing.slug}`}>{listing.title}</Link></h3>
                    <p className="text-gray-500 text-sm line-clamp-2">{listing.description}</p>
                    <div className="mt-2 flex justify-between items-center">
                        <span className="text-primary font-bold text-lg">
                            {listing.price?.toLocaleString() || "—"}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin size={14} /> {listing.location || "N/A"}
                        </span>
                    </div>
                    <div className="mt-2 flex items-center text-xs text-gray-400">
                        <Tag size={12} className="mr-1" /> {listing.category || "Uncategorized"}
                    </div>
                </div>
            </div>
        </>
    );
}
