import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchConversations } from "../../services/chatService";
import { Link } from 'react-router';

export default function ConversationsList() {
    const { data, isLoading } = useQuery({ queryKey: ['conversations'], queryFn: fetchConversations });
    if (isLoading) return <div>Loading...</div>;
    const conv = data || [];
    return (
        <div>
            {conv.map((c: any) => (
                <Link key={c.partner_id} to={`/chat/${c.partner_id}`} className="block p-3 border-b">
                    <div className="font-semibold">{c.partner.name}</div>
                    <div className="text-sm text-gray-500 truncate">{c.latest_message.body}</div>
                </Link>
            ))}
        </div>
    );
}
