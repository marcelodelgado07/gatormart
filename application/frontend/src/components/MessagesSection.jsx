/**
 * MessagesSection.jsx
 * Shows the user's conversations split into Buying / Selling,
 * and an open thread on the right with the meetup-request button.
 *
 * Author: Andres Pineda (UI), Marcelo Delgado (data wiring), Joe Bowen (meetup integration)
 */
import { useEffect, useState } from "react";
import MessageThread from "./MessageThread";

function MessagesSection() {
  const [conversations, setConversations] = useState([]);
  const [activeRole, setActiveRole] = useState("buyer"); // "buyer" or "seller"
  const [selectedConvoId, setSelectedConvoId] = useState(null);
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Initial load
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/conversations`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setConversations(data.results || []);
      } catch (err) {
        console.error("Failed to load conversations:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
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
              onMessageSent={() => {
                // refresh list so last_message updates
                fetch(`${BASE_URL}/api/conversations`, {
                  headers: { Authorization: `Bearer ${token}` },
                })
                  .then((r) => r.json())
                  .then((d) => setConversations(d.results || []));
              }}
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