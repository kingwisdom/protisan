import axios from "axios";

export const fetchMyListings = async () => {
    const { data } = await axios.get("/my-listings");
    return data;
};

export const updateListingStatus = async (id: number, status: string) => {
    return axios.patch(`/listings/${id}/status`, { status });
};

export const deleteListing = async (id: number) => {
    return axios.delete(`/listings/${id}`);
};
