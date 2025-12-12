import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    fetchMyListings,
    updateListingStatus,
    deleteListing,
} from "../services/myListingsService";

export const useMyListings = () => {
    const queryClient = useQueryClient();

    const listingsQuery = useQuery({
        queryKey: ["my-listings"],
        queryFn: fetchMyListings,
    });

    const statusMutation = useMutation({
        mutationFn: ({ id, status }: { id: number; status: string }) =>
            updateListingStatus(id, status),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["my-listings"] }),
    });

    const deleteMutation = useMutation({
        mutationFn: deleteListing,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["my-listings"] }),
    });

    return {
        ...listingsQuery,
        updateStatus: statusMutation.mutate,
        deleteListing: deleteMutation.mutate,
    };
};
