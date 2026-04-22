/**
 * MessagesSection.jsx
 * Placeholder section for the messaging/notifications system.
 * The real implementation lives on the feature/messages-notifications branch.
 * This stub exists so the account page renders the Messages tab cleanly
 * while the messaging feature is still in development.
 *
 * Author: Andres Pineda (placeholder)
 * Owner: feature/messages-notifications branch
 */
function MessagesSection() {
  // TODO: replace with real conversation data from messages API
  const previewConversations = [
    {
      id: 1,
      initials: "JK",
      name: "Jamie K.",
      time: "2h ago",
      preview: "Is the desk still available?",
      accentClass: "msg-accent-green",
    },
    {
      id: 2,
      initials: "MT",
      name: "Marcus T.",
      time: "yesterday",
      preview: "Meetup at the library tomorrow at 3?",
      accentClass: "msg-accent-coral",
    },
  ];

  return (
    <section className="messages-section">
      <h2>Messages</h2>
      <div className="placeholder-note">
        Placeholder section — owned by feature/messages-notifications branch
      </div>
      <div className="message-list">
        {previewConversations.map((c) => (
          <div key={c.id} className="message-preview">
            <div className={`msg-avatar ${c.accentClass}`}>{c.initials}</div>
            <div className="msg-body">
              <div className="msg-head">
                <span className="msg-name">{c.name}</span>
                <span className="msg-time">{c.time}</span>
              </div>
              <div className="msg-snippet">{c.preview}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MessagesSection;
