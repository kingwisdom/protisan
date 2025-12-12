import type { PaginatedResponse } from "../types/api";
import type { Listing } from "../types/listing";
import api from "./authService";

export const fetchListings = async (params?: Record<string, any>) => {
    const { data } = await api.get<PaginatedResponse<Listing>>("/listings", { params });
    return data;
};

export const searchListings = async (query: string, location?: string) => {
    const { data } = await api.get(`/listings`, {
        params: { search: query, location },
    });
    return data;
};

export const fetchListingById = async (id: any) => {
    const { data } = await api.get<Listing>(`/listings/${id}`);
    return data;
};

export const createListing = async (data: FormData) => {
    const response = await api.post("/listings", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

export const deleteListing = async (id: number) => {
    const { data } = await api.delete(`/listings/${id}`);
    return data;
};