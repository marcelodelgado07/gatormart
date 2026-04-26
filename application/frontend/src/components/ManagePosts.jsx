/**
 * ManagePosts.jsx
 * Lets users view and manage their listings, split across
 * Active, Archived, and Sold sub-tabs.
 *
 * Author: Andres Pineda
 */
import { useState } from "react";
import "../styles/ManagePosts.css";

function ManagePosts() {
  const [subTab, setSubTab] = useState("active");

  const [posts, setPosts] = useState({
    active: [
      { id: 1, title: "Calculus: Early Transcendentals (8th ed.)", price: 45, category: "Books", condition: "Good", postedAt: "2026-04-18", imageUrl: "https://picsum.photos/seed/book1/200/200" },
      { id: 2, title: "IKEA desk lamp — barely used", price: 12, category: "Furniture", condition: "Like New", postedAt: "2026-04-21", imageUrl: "https://picsum.photos/seed/lamp/200/200" },
      { id: 3, title: "Logitech MX Master 3 mouse", price: 60, category: "Electronics", condition: "Good", postedAt: "2026-04-23", imageUrl: "https://picsum.photos/seed/mouse/200/200" },
    ],
    archived: [
      { id: 4, title: "Old chemistry textbook", price: 20, category: "Books", condition: "Fair", postedAt: "2026-03-02", archivedAt: "2026-04-10", imageUrl: "https://picsum.photos/seed/chem/200/200" },
      { id: 5, title: "Mini fridge — moved out", price: 80, category: "Furniture", condition: "Good", postedAt: "2026-02-15", archivedAt: "2026-03-30", imageUrl: "https://picsum.photos/seed/fridge/200/200" },
    ],
    sold: [
      { id: 6, title: "iPad Air (2022) 64GB", price: 320, category: "Electronics", condition: "Like New", postedAt: "2026-03-10", soldAt: "2026-03-25", soldTo: "@maria_g", imageUrl: "https://picsum.photos/seed/ipad/200/200" },
      { id: 7, title: "Operating Systems textbook (Silberschatz)", price: 35, category: "Books", condition: "Good", postedAt: "2026-02-20", soldAt: "2026-03-05", soldTo: "@kyler", imageUrl: "https://picsum.photos/seed/osbook/200/200" },
    ],
  });

  const handleArchive = (id) => {
    setPosts((prev) => {
      const post = prev.active.find((p) => p.id === id);
      if (!post) return prev;
      return {
        ...prev,
        active: prev.active.filter((p) => p.id !== id),
        archived: [...prev.archived, { ...post, archivedAt: new Date().toISOString().slice(0, 10) }],
      };
    });
  };

  const handleMarkSold = (id) => {
    setPosts((prev) => {
      const post = prev.active.find((p) => p.id === id);
      if (!post) return prev;
      return {
        ...prev,
        active: prev.active.filter((p) => p.id !== id),
        sold: [...prev.sold, { ...post, soldAt: new Date().toISOString().slice(0, 10), soldTo: "@buyer" }],
      };
    });
  };

  const handleRestore = (id) => {
    setPosts((prev) => {
      const post = prev.archived.find((p) => p.id === id);
      if (!post) return prev;
      const { archivedAt, ...rest } = post;
      return {
        ...prev,
        archived: prev.archived.filter((p) => p.id !== id),
        active: [...prev.active, rest],
      };
    });
  };

  const handlePermanentDelete = (id) => {
    if (!window.confirm("Permanently delete this post? This cannot be undone.")) return;
    setPosts((prev) => ({ ...prev, archived: prev.archived.filter((p) => p.id !== id) }));
  };

  const renderPostCard = (post, actions) => (
    <li key={post.id} className="manage-posts-item">
      <img src={post.imageUrl} alt={post.title} className="manage-posts-item-image" />
      <div className="manage-posts-item-info">
        <div className="manage-posts-item-title">{post.title}</div>
        <div className="manage-posts-item-meta">
          ${post.price} · {post.category} · {post.condition}
          {post.archivedAt && ` · archived ${post.archivedAt}`}
          {post.soldAt && ` · sold ${post.soldAt} to ${post.soldTo}`}
        </div>
      </div>
      <div className="manage-posts-item-actions">{actions}</div>
    </li>
  );

  const renderContent = () => {
    if (subTab === "active") {
      if (!posts.active.length) return <p className="manage-posts-empty">You have no active listings.</p>;
      return (
        <ul className="manage-posts-list">
          {posts.active.map((post) => renderPostCard(post,
            <>
              <button className="manage-posts-btn-secondary" onClick={() => handleMarkSold(post.id)}>Mark Sold</button>
              <button className="manage-posts-btn-danger" onClick={() => handleArchive(post.id)}>Archive</button>
            </>
          ))}
        </ul>
      );
    }
    if (subTab === "archived") {
      if (!posts.archived.length) return <p className="manage-posts-empty">No archived posts.</p>;
      return (
        <ul className="manage-posts-list">
          {posts.archived.map((post) => renderPostCard(post,
            <>
              <button className="manage-posts-btn-secondary" onClick={() => handleRestore(post.id)}>Restore</button>
              <button className="manage-posts-btn-danger" onClick={() => handlePermanentDelete(post.id)}>Delete Forever</button>
            </>
          ))}
        </ul>
      );
    }
    if (subTab === "sold") {
      if (!posts.sold.length) return <p className="manage-posts-empty">No sold items yet.</p>;
      return (
        <ul className="manage-posts-list">
          {posts.sold.map((post) => renderPostCard(post, null))}
        </ul>
      );
    }
    return null;
  };

  return (
    <section className="manage-posts">
      <header className="manage-posts-header"><h2>Manage Posts</h2></header>
      <div className="manage-posts-subnav">
        <button className={`manage-posts-subnav-btn ${subTab === "active" ? "active" : ""}`} onClick={() => setSubTab("active")}>Active ({posts.active.length})</button>
        <button className={`manage-posts-subnav-btn ${subTab === "archived" ? "active" : ""}`} onClick={() => setSubTab("archived")}>Archived ({posts.archived.length})</button>
        <button className={`manage-posts-subnav-btn ${subTab === "sold" ? "active" : ""}`} onClick={() => setSubTab("sold")}>Sold ({posts.sold.length})</button>
      </div>
      <div className="manage-posts-content">{renderContent()}</div>
    </section>
  );
}

export default ManagePosts;