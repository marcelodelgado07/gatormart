/**
 * MessageThread.jsx
 * Renders an open conversation: messages, send box, and the
 * "Request Meetup" button (only visible when the user is the buyer).
 *
 * Author: Joe Bowen / Andres / Marcelo
 */
import { useEffect, useState, useRef } from "react";

const MOCK_MESSAGES = {
  1: [
    { message_id: 1, is_mine: false, body: "Hey, is the MacBook still available?" },
    { message_id: 2, is_mine: true,  body: "Yes it is! Great condition, barely used." },
    { message_id: 3, is_mine: false, body: "Awesome. Would you take $750?" },
    { message_id: 4, is_mine: true,  body: "I could do $780 — it comes with the charger too." },
    { message_id: 5, is_mine: false, body: "Deal. When can we meet?" },
  ],
  2: [
    { message_id: 6, is_mine: false, body: "Hi! Is the Calculus book still for sale?" },
    { message_id: 7, is_mine: true,  body: "Yes, $15 firm." },
    { message_id: 8, is_mine: false, body: "Can we meet at the library tomorrow at 3?" },
  ],
  3: [
    { message_id: 9,  is_mine: false, body: "Hi, I saw your IKEA Desk listing." },
    { message_id: 10, is_mine: true,  body: "Yes, still available! It's in great shape." },
    { message_id: 11, is_mine: false, body: "What's the lowest you'd go?" },
  ],
  4: [
    { message_id: 12, is_mine: false, body: "Does the Sony headphones come with the original case?" },
    { message_id: 13, is_mine: true,  body: "Yes, full original packaging!" },
  ],
};

function MessageThread({ conversation, onMessageSent }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);

  // Load mock messages whenever the selected conversation changes
  useEffect(() => {
    if (!conversation) return;
    setMessages(MOCK_MESSAGES[conversation.conversation_id] || []);
  }, [conversation?.conversation_id]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { message_id: Date.now(), is_mine: true, body: draft.trim() },
    ]);
    setDraft("");
    onMessageSent?.();
  };


  return (
    <div className="message-thread">
      <div className="thread-header">
        <div>
          <div className="thread-title">{conversation.item_title}</div>
          <div className="thread-subtitle">with {conversation.other_user_name}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="thread-messages">
        {messages.length === 0 ? (
          <div className="empty-state">No messages yet — say hi 👋</div>
        ) : (
          messages.map((m) => (
            <div
              key={m.message_id}
              className={`thread-message ${m.is_mine ? "mine" : "theirs"}`}
            >
              <div className="bubble">{m.body}</div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <form className="thread-composer" onSubmit={sendMessage}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
        />
        <button type="submit" className="btn-primary">Send</button>
      </form>
    </div>
  );
}

export default MessageThread;