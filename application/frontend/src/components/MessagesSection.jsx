/**
 * MessagesSection.jsx
 * Shows the user's conversations split into Buying / Selling,
 * and an open thread on the right with the meetup-request button.
 *
 * Author: Andres Pineda (UI), Marcelo Delgado (data wiring), Joe Bowen (meetup integration)
 */
import { useEffect, useState } from "react";
import MessageThread from "./MessagesThread";

function MessagesSection() {
  const [conversations, setConversations] = useState([]);
  const [activeRole, setActiveRole] = useState("buyer");
  const [selectedConvoId, setSelectedConvoId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const BASE_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  const loadConversations = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/conversations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || `HTTP ${res.status}`);
      }
      const data = await res.json();
      setConversations(data.results || []);
      setError("");
    } catch (err) {
      console.error("Failed to load conversations:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  const filtered = conversations.filter((c) => c.role === activeRole);
  const selectedConvo = conversations.find(
    (c) => c.conversation_id === selectedConvoId
  );

  return (
    <section className="messages-section">
      <h2>Messages</h2>

      <div className="messages-layout">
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
          ) : error ? (
            <div className="empty-state" style={{ color: "red" }}>
              Error: {error}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              {activeRole === "buyer"
                ? "No conversations about items you're buying yet."
                : "No conversations about items you're selling yet."}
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

        <div className="messages-thread-pane">
          {selectedConvo ? (
            <MessageThread
              conversation={selectedConvo}
              onMessageSent={loadConversations}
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