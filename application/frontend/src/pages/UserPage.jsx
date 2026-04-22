/**
 * UserPage.jsx
 * Account management page for Gator Mart.
 * Provides a sidebar with tabs for managing posts, viewing messages,
 * and viewing/updating profile info.
 *
 * Author: Andres Pineda
 * Co-owner: Bart Beltran (Profile section)
 * Requirements: view active/archived/sold listings, delete posts,
 * mark posts as sold, cancel meetup, view/update profile info.
 */
import { useState } from "react";
import ManagePosts from "../components/ManagePosts";
import ProfileSection from "../components/ProfileSection";
import MessagesSection from "../components/MessagesSection";
import "../styles/UserPage.css";

function UserPage() {
  const [activeTab, setActiveTab] = useState("posts");

  // TODO: pull real user info from auth context once login is merged
  const user = {
    initials: "--",
    displayName: "Signed-in user",
    username: "@username",
  };

  const renderTab = () => {
    if (activeTab === "posts") return <ManagePosts />;
    if (activeTab === "messages") return <MessagesSection />;
    if (activeTab === "profile") return <ProfileSection />;
    return null;
  };

  return (
    <div className="account-page">
      <aside className="account-sidebar">
        <div className="account-user-card">
          <div className="account-avatar">{user.initials}</div>
          <div className="account-user-info">
            <div className="account-user-name">{user.displayName}</div>
            <div className="account-user-handle">{user.username}</div>
          </div>
        </div>

        <button
          className={`account-nav-btn ${activeTab === "posts" ? "active" : ""}`}
          onClick={() => setActiveTab("posts")}
        >
          Manage Posts
        </button>
        <button
          className={`account-nav-btn ${activeTab === "messages" ? "active" : ""}`}
          onClick={() => setActiveTab("messages")}
        >
          Messages
        </button>
        <button
          className={`account-nav-btn ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
      </aside>

      <main className="account-content">{renderTab()}</main>
    </div>
  );
}

export default UserPage;
