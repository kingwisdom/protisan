import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { createListing } from "../../services/listingService";
import { toast } from "sonner";
import Loader from "../../components/ui/Loader";
import Input from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import Button from "../../components/ui/Button";

interface FormState {
    title: string;
    description: string;
    price: string;
    category: string;
    location: string;
    images: FileList | null;
}

export default function SellPage() {
    const [form, setForm] = useState<FormState>({
        title: "",
        description: "",
        price: "",
        category: "",
        location: "",
        images: null,
    });

    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: (data: FormData) => createListing(data),
        onSuccess: () => {
            toast.success("Listing created successfully!");
            navigate("/my-listings");
        },
        onError: () => {
            toast.error("Failed to create listing. Please try again.");
        },
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, images: e.target.files });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (key === "images" && value instanceof FileList) {
                Array.from(value).forEach((file) => formData.append("images[]", file));
            } else {
                formData.append(key, value as string);
            }
        });

        mutation.mutate(formData);
    };

    if (mutation.isPending) return <Loader />;

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Sell an Item</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    name="title"
                    label="Title"
                    placeholder="e.g., Toyota Camry 2010"
                    required
                    value={form.title}
                    onChange={handleChange}
                />

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Description</span>
                    </label>
                    <textarea
                        name="description"
                        placeholder="Write a detailed description..."
                        className="textarea textarea-bordered h-32"
                        required
                        value={form.description}
                        onChange={handleChange}
                    />
                </div>

                <Input
                    name="price"
                    label="Price (₦)"
                    placeholder="Enter price"
                    type="number"
                    required
                    value={form.price}
                    onChange={handleChange}
                />

                <Select
                    name="category"
                    label="Category"
                    required
                    value={form.category}
                    onChange={handleChange}
                >
                    <option value="">Select Category</option>
                    <option value="Vehicles">Vehicles</option>
                    <option value="Property">Property</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Training">Training</option>
                    <option value="Artisans">Artisans</option>
                </Select>

                <Input
                    name="location"
                    label="Location"
                    placeholder="e.g., Lagos"
                    required
                    value={form.location}
                    onChange={handleChange}
                />

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Upload Images</span>
                    </label>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="file-input file-input-bordered w-full"
                        onChange={handleFileChange}
                    />
                </div>

                <Button type="submit" loading={mutation.isPending} className="w-full btn-primary">
                    Post Listing
                </Button>
            </form>
        </div>
    );
}
