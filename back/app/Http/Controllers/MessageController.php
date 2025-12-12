<?php
namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\User;
use App\Models\Listing;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Events\MessageSent;

class MessageController extends Controller
{
    // fetch all conversations (brief)
    public function conversations(Request $request)
    {
        $userId = $request->user()->id;

        // fetch distinct conversation partners with latest message
        $conversations = Message::where(function ($q) use ($userId) {
            $q->where('sender_id', $userId)->orWhere('receiver_id', $userId);
        })
            ->selectRaw('*, CASE WHEN sender_id = ? THEN receiver_id ELSE sender_id END as partner_id', [$userId])
            ->orderBy('created_at', 'desc')
            ->get()
            ->groupBy('partner_id')
            ->map(function ($msgs, $partnerId) {
                $latest = $msgs->first();
                return [
                    'partner_id' => (int) $partnerId,
                    'latest_message' => $latest,
                    'unread_count' => collect($msgs)->whereNull('read_at')->where('receiver_id', $partnerId)->count(),
                    'partner' => $latest->sender_id == $partnerId ? $latest->sender : $latest->receiver,
                ];
            })->values();

        return response()->json($conversations);
    }

    // fetch messages between authenticated user and partner (conversation)
    public function conversation(Request $request, int $partnerId)
    {
        $userId = $request->user()->id;

        // check partner exists
        $partner = User::findOrFail($partnerId);

        $messages = Message::where(function ($q) use ($userId, $partnerId) {
            $q->where('sender_id', $userId)->where('receiver_id', $partnerId);
        })->orWhere(function ($q) use ($userId, $partnerId) {
            $q->where('sender_id', $partnerId)->where('receiver_id', $userId);
        })->orderBy('created_at', 'asc')->get();

        return response()->json($messages);
    }

    // send message
    public function send(Request $request)
    {
        $validated = $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'body' => 'required|string|max:2000',
            'listing_id' => 'nullable|exists:listings,id',
        ]);

        $sender = $request->user();
        $receiverId = $validated['receiver_id'];

        // create message
        $message = Message::create([
            'listing_id' => $validated['listing_id'] ?? null,
            'sender_id' => $sender->id,
            'receiver_id' => $receiverId,
            'body' => $validated['body'],
        ]);

        // Dispatch an event for real-time broadcast (Pusher)
        // Event implementation below
        broadcast(new MessageSent($message))->toOthers();

        return response()->json($message, 201);
    }

    // mark messages as read (mark all from partner to authenticated as read)
    public function markRead(Request $request, int $partnerId)
    {
        $userId = $request->user()->id;

        Message::where('sender_id', $partnerId)
            ->where('receiver_id', $userId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return response()->json(['message' => 'marked']);
    }

    // delete message (optional): only sender or receiver can delete - will soft delete? here hard delete
    public function destroy(Request $request, Message $message)
    {
        $userId = $request->user()->id;
        if ($message->sender_id !== $userId && $message->receiver_id !== $userId) {
            abort(403);
        }
        $message->delete();
        return response()->json(['message' => 'deleted']);
    }
}
