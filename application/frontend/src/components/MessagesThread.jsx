/**
 * MessagesThread.jsx
 * Renders an open conversation: messages, send box, and the
 * "Request Meetup" button (only visible when the user is the buyer).
 *
 * Author: Joe Bowen / Andres / Marcelo
 */
import { useEffect, useState, useRef } from "react";

function MessageThread({ conversation, onMessageSent }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [meetupOpen, setMeetupOpen] = useState(false);
  const [meetupTime, setMeetupTime] = useState("");
  const [meetupLocationId, setMeetupLocationId] = useState("");
  const [meetupSent, setMeetupSent] = useState(false);
  const endRef = useRef(null);

  const BASE_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const currentUserId = storedUser.user_id;

  const loadMessages = async () => {
    if (!conversation) return;
    try {
      const res = await fetch(
        `${BASE_URL}/api/conversations/${conversation.conversation_id}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages(data.results || []);
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  useEffect(() => {
    loadMessages();
    setMeetupSent(false);
    setMeetupOpen(false);
  }, [conversation?.conversation_id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    try {
      const res = await fetch(
        `${BASE_URL}/api/conversations/${conversation.conversation_id}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ body: draft.trim() }),
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setDraft("");
      await loadMessages();
      onMessageSent?.();
    } catch (err) {
      console.error("Failed to send message:", err);
      alert("Could not send message");
    }
  };

  const sendMeetupRequest = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BASE_URL}/api/meetup_requests/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          post_id: conversation.post_id,
          meetup_location_id: meetupLocationId ? Number(meetupLocationId) : null,
          requested_time: meetupTime || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || "Could not send meetup request");
        return;
      }
      // Drop a system message into the chat so both parties see it
      await fetch(
        `${BASE_URL}/api/conversations/${conversation.conversation_id}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            body: `📍 Meetup requested${meetupTime ? ` for ${meetupTime}` : ""}.`,
          }),
        }
      );
      setMeetupSent(true);
      setMeetupOpen(false);
      setMeetupTime("");
      setMeetupLocationId("");
      await loadMessages();
      onMessageSent?.();
    } catch (err) {
      console.error("Failed to send meetup request:", err);
      alert("Could not send meetup request");
    }
  };

  const isBuyer = conversation.role === "buyer";

  return (
    <div className="message-thread">
      <div className="thread-header">
        <div>
          <div className="thread-title">{conversation.item_title}</div>
          <div className="thread-subtitle">with {conversation.other_user_name}</div>
        </div>
        {isBuyer && (
          <button
            className="btn-small btn-meetup"
            onClick={() => setMeetupOpen((v) => !v)}
          >
            Request Meetup
          </button>
        )}
      </div>

      {meetupOpen && (
        <form className="meetup-inline-form" onSubmit={sendMeetupRequest}>
          <label>
            Time
            <input
              type="datetime-local"
              value={meetupTime}
              onChange={(e) => setMeetupTime(e.target.value)}
            />
          </label>
          <label>
            Location ID (optional)
            <input
              type="number"
              placeholder="e.g. 1"
              value={meetupLocationId}
              onChange={(e) => setMeetupLocationId(e.target.value)}
            />
          </label>
          <button type="submit" className="btn-primary">Send Request</button>
        </form>
      )}

      {meetupSent && (
        <div className="meetup-confirmation">Meetup request sent ✓</div>
      )}

      <div className="thread-messages">
        {messages.length === 0 ? (
          <div className="empty-state">No messages yet — say hi 👋</div>
        ) : (
          messages.map((m) => (
            <div
              key={m.message_id}
              className={`thread-message ${
                m.sender_user_id === currentUserId ? "mine" : "theirs"
              }`}
            >
              <div className="bubble">{m.body}</div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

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