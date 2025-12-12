import api from "./authService";

export const fetchConversations = async () => {
    const { data } = await api.get("/conversations");
    return data;
};

export const fetchConversation = async (partnerId: number) => {
    const { data } = await api.get(`/conversations/${partnerId}`);
    return data;
};

export const sendMessage = async (payload: { receiver_id: number; body: string; listing_id?: number }) => {
    const { data } = await api.post("/messages", payload);
    return data;
};

export const markRead = async (partnerId: number) => {
    return api.post(`/conversations/${partnerId}/read`);
};
