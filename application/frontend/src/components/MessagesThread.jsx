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

  // === Meetup request state ===
  const [meetupOpen, setMeetupOpen] = useState(false);
  const [meetupTime, setMeetupTime] = useState("");
  const [meetupLocationId, setMeetupLocationId] = useState("");
  const [meetupSent, setMeetupSent] = useState(false);
  const [meetupError, setMeetupError] = useState("");
  const [locations, setLocations] = useState([]);

  const BASE_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Load mock messages whenever the selected conversation changes
  useEffect(() => {
    if (!conversation) return;
    setMessages(MOCK_MESSAGES[conversation.conversation_id] || []);
    setMeetupOpen(false);
    setMeetupSent(false);
    setMeetupError("");
    setMeetupTime("");
    setMeetupLocationId("");
  }, [conversation?.conversation_id]);

  // Fetch list of meetup locations once on mount
  useEffect(() => {
    const loadLocations = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/meetup_requests/locations`);
        if (!res.ok) return;
        const data = await res.json();
        setLocations(data.results || []);
      } catch (err) {
        console.error("Failed to load meetup locations:", err);
      }
    };
    loadLocations();
  }, []);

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

  // Send meetup request to backend
  const sendMeetupRequest = async (e) => {
    e.preventDefault();
    setMeetupError("");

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
        setMeetupError(data.detail || "Could not send meetup request");
        return;
      }

      // Build a confirmation message for the thread
      const chosenLocation = locations.find(
        (l) => l.meetup_location_id === Number(meetupLocationId)
      );
      const locationText = chosenLocation ? ` at ${chosenLocation.location_name}` : "";
      const timeText = meetupTime ? ` for ${new Date(meetupTime).toLocaleString()}` : "";

      setMessages((prev) => [
        ...prev,
        {
          message_id: Date.now(),
          is_mine: true,
          body: `📍 Meetup requested${locationText}${timeText}.`,
        },
      ]);
      setMeetupSent(true);
      setMeetupOpen(false);
      setMeetupTime("");
      setMeetupLocationId("");
    } catch (err) {
      setMeetupError("Network error — please try again");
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
            {meetupOpen ? "Cancel" : "Request Meetup"}
          </button>
        )}
      </div>

      {/* Inline meetup form */}
      {meetupOpen && (
        <form className="meetup-inline-form" onSubmit={sendMeetupRequest}>
          <label>
            Proposed Time
            <input
              type="datetime-local"
              value={meetupTime}
              onChange={(e) => setMeetupTime(e.target.value)}
              required
            />
          </label>
          <label>
            Location
            <select
              value={meetupLocationId}
              onChange={(e) => setMeetupLocationId(e.target.value)}
              required
            >
              <option value="">Select a location…</option>
              {locations.map((loc) => (
                <option key={loc.meetup_location_id} value={loc.meetup_location_id}>
                  {loc.location_name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary">Send Request</button>
          {meetupError && <div className="meetup-error">{meetupError}</div>}
        </form>
      )}

      {meetupSent && !meetupOpen && (
        <div className="meetup-confirmation">Meetup request sent ✓</div>
      )}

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
