import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useListings } from "../hooks/useListings";
import Card from "../components/ui/Card";

export default function SearchResults() {
    const [search, setSearch] = useState("");
    const { data, isLoading } = useListings(search, "Lagos");

    const localListings = data?.local?.data ?? [];
    const aiListings = data?.ai ?? [];

    return (
        <div className="container mx-auto p-6">
            <input
                type="text"
                placeholder="Search items..."
                className="input input-bordered w-full mb-6"
                onChange={(e) => setSearch(e.target.value)}
            />

            {isLoading ? (
                <div className="flex justify-center p-12">
                    <Loader2 className="animate-spin" />
                </div>
            ) : (
                <>
                    {localListings.length > 0 && (
                        <>
                            <h2 className="text-xl font-semibold mb-3">Local Listings</h2>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {localListings.map((listing: any) => (
                                    <Card key={listing.id} className="p-4">
                                        <img
                                            src={`/storage/${listing.images?.[0]}`}
                                            className="w-full h-40 object-cover rounded-lg"
                                        />
                                        <h3 className="mt-2 font-semibold">{listing.title}</h3>
                                        <p>₦{listing.price.toLocaleString()}</p>
                                        <p className="text-sm text-gray-500">{listing.location}</p>
                                    </Card>
                                ))}
                            </div>
                        </>
                    )}

                    {aiListings.length > 0 && (
                        <>
                            <h2 className="text-xl font-semibold mt-10 mb-3">
                                AI Suggested Listings
                            </h2>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {aiListings.map((item: any, i: number) => (
                                    <Card key={i} className="p-4 border-dashed">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-40 object-cover rounded-lg"
                                        />
                                        <h3 className="mt-2 font-semibold">{item.title}</h3>
                                        <p>₦{item.price}</p>
                                        <p className="text-sm text-gray-500">{item.location}</p>
                                        <a
                                            href={item.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-500 text-sm mt-1 underline"
                                        >
                                            View source
                                        </a>
                                    </Card>
                                ))}
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}
