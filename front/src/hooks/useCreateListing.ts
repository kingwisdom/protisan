import { useMutation } from "@tanstack/react-query";
import { createListing } from "../services/listingService";

export const useCreateListing = () =>
    useMutation({
        mutationFn: createListing,
    });
