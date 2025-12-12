import { useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import Pusher from "pusher-js";
import { fetchConversation, sendMessage as apiSendMessage } from "../services/chatService";
import useAuthStore from "../store/useAuthStore";

declare global {
    interface Window { Echo?: any; }
}

export function useConversation(partnerId: number) {
    const queryClient = useQueryClient();
    const authUser = useAuthStore((s: any) => s.user);

    const { data, isLoading } = useQuery({
        queryKey: ["conversation", partnerId],
        queryFn: () => fetchConversation(partnerId),
        enabled: !!partnerId,
    });

    // mutation to send message
    const sendMutation = useMutation({
        mutationFn: apiSendMessage,
        onSuccess: (newMsg) => {
            // append to cache
            queryClient.setQueryData(["conversation", partnerId], (old: any) => {
                return [...(old || []), newMsg];
            });
        }
    });

    // Real-time subscription via Pusher/Echo
    useEffect(() => {
        if (!partnerId) return;
        const pusherKey = import.meta.env.VITE_PUSHER_KEY;
        const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER;

        if (pusherKey) {
            const pusher = new Pusher(pusherKey, {
                cluster: pusherCluster,
                authEndpoint: `${import.meta.env.VITE_API_URL}/broadcasting/auth`,
                auth: { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
            });

            const channel = pusher.subscribe(`private-chat.${authUser?.id}`);
            channel.bind('App\\Events\\MessageSent', (payload: any) => {
                // if message is for current conversation partner append
                if (payload.sender_id === partnerId || payload.receiver_id === partnerId) {
                    queryClient.invalidateQueries({ queryKey: ["conversation", partnerId] });
                }
            });

            return () => {
                channel.unbind_all();
                // pusher.unsubscribe(channel); 
                pusher.disconnect();
            };
        } else {
            // polling fallback: poll every 5s
            const iv = setInterval(() => queryClient.invalidateQueries({ queryKey: ["conversation", partnerId] }), 5000);
            return () => clearInterval(iv);
        }
    }, [partnerId]);

    return {
        messages: data || [],
        isLoading,
        send: (payload: { receiver_id: number; body: string; listing_id?: number }) => sendMutation.mutate(payload),
        isSending: true//sendMutation?.isLoading,
    };
}
