import { useParams } from 'react-router';
import { useConversation } from '../hooks/useConversation';
import { useState, useRef, useEffect } from 'react';
import ConversationsList from '../components/chat/ConversationsList';

export default function ChatPage() {
    const { partnerId } = useParams();
    const pid = Number(partnerId);
    const { messages, isLoading, send } = useConversation(pid);
    const [text, setText] = useState('');
    const endRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    const onSend = (e: any) => {
        e.preventDefault();
        if (!text.trim()) return;
        send({ receiver_id: pid, body: text });
        setText('');
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="grid grid-cols-4 gap-4 min-h-screen">
            <div className="col-span-1 border-r"><ConversationsList /></div>
            <div className="col-span-3 flex flex-col">
                <div className="flex-1 overflow-auto p-4">
                    {messages.map((m: any) => (
                        <div key={m.id} className={`mb-3 ${m.sender_id === Number(localStorage.getItem('userId')) ? 'text-right' : 'text-left'}`}>
                            <div className="inline-block bg-base-200 p-3 rounded">{m.body}</div>
                        </div>
                    ))}
                    <div ref={endRef} />
                </div>
                <form onSubmit={onSend} className="p-4 border-t flex gap-2">
                    <input value={text} onChange={(e) => setText(e.target.value)} className="input input-bordered flex-1" placeholder="Write a message..." />
                    <button className="btn btn-primary" type="submit">Send</button>
                </form>
            </div>
        </div>
    );
}
