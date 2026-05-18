/**
 * MessagesSection.jsx
 * Shows the user's conversations split into Buying / Selling,
 * and an open thread on the right with the meetup-request button.
 *
 * Author: Andres Pineda (UI), Marcelo Delgado (data wiring), Joe Bowen (meetup integration)
 */
import { useEffect, useState } from "react";
import MessageThread from "./MessagesThread";

const MOCK_CONVERSATIONS = [
  {
    conversation_id: 1,
    role: "buyer",
    other_user_name: "Jamie K.",
    item_title: "MacBook Pro 2021",
    last_message: "I could do $780 — it comes with the charger too.",
    post_id: 1,
  },
  {
    conversation_id: 2,
    role: "buyer",
    other_user_name: "Marcus T.",
    item_title: "Calculus Textbook",
    last_message: "Can we meet at the library tomorrow at 3?",
    post_id: 2,
  },
  {
    conversation_id: 3,
    role: "seller",
    other_user_name: "Alex R.",
    item_title: "IKEA Desk",
    last_message: "What's the lowest you'd go?",
    post_id: 3,
  },
  {
    conversation_id: 4,
    role: "seller",
    other_user_name: "Sam W.",
    item_title: "Sony Headphones",
    last_message: "Does it come with the original case?",
    post_id: 4,
  },
];

function MessagesSection() {
  const [conversations, setConversations] = useState([]);
  const [activeRole, setActiveRole] = useState("buyer"); // "buyer" or "seller"
  const [selectedConvoId, setSelectedConvoId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setConversations(MOCK_CONVERSATIONS);
    setLoading(false);
  }, []);

  const filtered = conversations.filter((c) => c.role === activeRole);
  const selectedConvo = conversations.find(
    (c) => c.conversation_id === selectedConvoId
  );

  return (
    <section className="messages-section">
      <h2>Messages</h2>

      <div className="messages-layout">
        {/* LEFT: conversation list */}
        <div className="messages-list-pane">
          <div className="messages-role-toggle">
            <button
              className={`role-btn ${activeRole === "buyer" ? "active" : ""}`}
              onClick={() => { setActiveRole("buyer"); setSelectedConvoId(null); }}
            >
              Buying
            </button>
            <button
              className={`role-btn ${activeRole === "seller" ? "active" : ""}`}
              onClick={() => { setActiveRole("seller"); setSelectedConvoId(null); }}
            >
              Selling
            </button>
          </div>

          {loading ? (
            <div className="empty-state">Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              {activeRole === "buyer"
                ? "No conversations about items you’re buying yet."
                : "No conversations about items you’re selling yet."}
            </div>
          ) : (
            <div className="message-list">
              {filtered.map((c) => (
                <button
                  key={c.conversation_id}
                  className={`message-preview ${
                    selectedConvoId === c.conversation_id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedConvoId(c.conversation_id)}
                >
                  <div className="msg-avatar msg-accent-green">
                    {(c.other_user_name || "?").charAt(0).toUpperCase()}
                  </div>
                  <div className="msg-body">
                    <div className="msg-head">
                      <span className="msg-name">{c.other_user_name}</span>
                    </div>
                    <div className="msg-snippet">
                      <strong>{c.item_title}</strong>
                      {c.last_message ? ` — ${c.last_message}` : " — no messages yet"}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: open thread */}
        <div className="messages-thread-pane">
          {selectedConvo ? (
            <MessageThread
              conversation={selectedConvo}
              onMessageSent={() => {}}
            />
          ) : (
            <div className="empty-state">Select a conversation to view messages.</div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MessagesSection;