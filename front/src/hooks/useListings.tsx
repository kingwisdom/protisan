import { useQuery } from "@tanstack/react-query";
import { searchListings } from "../services/listingService";

export const useListings = (query: string, location?: string) => {
    return useQuery({
        queryKey: ["listings", query, location],
        queryFn: () => searchListings(query, location),
        enabled: !!query,
    });
};
