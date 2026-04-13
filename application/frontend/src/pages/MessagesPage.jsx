import React from "react";
import "../styles/MessagesPage.css";

const MessagesPage = () => {
    return (
        <div className="messages-container">
            <h1>Messages & Notifications</h1>
            <div className="messages-empty-state">
                <p>You have no messages yet.</p>
                <p>When you receive messages or notifications, they will appear here.</p>
            </div>
        </div>
    );
};

export default MessagesPage;
