// import { Listing } from "../../types/listing";

interface Props {
    listing: any;
    onStatusChange: (status: string) => void;
    onDelete: () => void;
}

export default function MyListingCard({
    listing,
    onStatusChange,
    onDelete,
}: Props) {
    return (
        <div className="card bg-base-100 shadow-md">
            <div className="card-body">
                <h2 className="card-title">{listing.title}</h2>

                {listing.price && (
                    <p className="font-semibold">
                        ₦{listing.price.toLocaleString()}
                    </p>
                )}

                <p className="text-sm text-gray-500">{listing.location}</p>

                <select
                    className="select select-bordered mt-2"
                    value={listing.status}
                    onChange={(e) => onStatusChange(e.target.value)}
                >
                    <option value="active">Active</option>
                    <option value="sold">Sold</option>
                    <option value="inactive">Inactive</option>
                </select>

                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-error btn-sm" onClick={onDelete}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
