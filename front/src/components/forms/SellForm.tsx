import { useState } from "react";
import { useCreateListing } from "../../hooks/useCreateListing";

const categories = [
    "Vehicles",
    "Property",
    "Electronics",
    "Fashion",
    "Training",
    "Artisan Services",
];

export default function SellForm() {
    const { mutateAsync, isPending } = useCreateListing();
    const [images, setImages] = useState<File[]>([]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        images.forEach((img) => formData.append("images[]", img));

        await mutateAsync(formData);
        form.reset();
        setImages([]);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5 max-w-xl mx-auto">
            <input
                name="title"
                className="input input-bordered w-full"
                placeholder="Listing title"
                required
            />

            <textarea
                name="description"
                className="textarea textarea-bordered w-full"
                placeholder="Describe your item"
                required
            />

            <input
                name="price"
                type="number"
                className="input input-bordered w-full"
                placeholder="Price (optional)"
            />

            <select name="category" className="select select-bordered w-full" required>
                <option value="">Select category</option>
                {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                ))}
            </select>

            <input
                name="location"
                className="input input-bordered w-full"
                placeholder="Location e.g Lagos"
                required
            />

            <input
                type="file"
                multiple
                accept="image/*"
                className="file-input file-input-bordered w-full"
                onChange={(e) => setImages(Array.from(e.target.files || []))}
            />

            <button
                className="btn btn-primary w-full"
                disabled={isPending}
            >
                {isPending ? "Posting..." : "Post Listing"}
            </button>
        </form>
    );
}
