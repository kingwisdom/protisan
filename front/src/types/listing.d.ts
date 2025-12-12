export interface Listing {
    id: number;
    user_id: number;
    title: string;
    slug: string;
    description?: string;
    price?: number;
    category?: string;
    location?: string;
    images?: any;
    status: "active" | "inactive" | "sold";
    user?: {
        id: number;
        name: string;
    };
    created_at?: string;
    updated_at?: string;
}

export interface CreateListingPayload {
    title: string;
    description: string;
    price?: number;
    category: string;
    location: string;
    images: File[];
}