/**
 * ManagePosts.jsx
 * Section of the account page where users manage their listings.
 * Supports filtering by status (active, archived, sold) and actions:
 * delete, archive/restore, mark as sold, cancel meetup.
 *
 * Author: Andres Pineda
 */
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ManagePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("active");

  // TODO: replace with real user ID from auth once login is implemented
  const userId = 1;
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

  useEffect(() => {
    fetchUserPosts();
  }, []);

  const fetchUserPosts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/posts/user/${userId}`);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError("Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/posts/${postId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPosts(posts.filter((post) => post.post_id !== postId));
      } else {
        alert("Failed to delete post.");
      }
    } catch (err) {
      alert("Error deleting post.");
    }
  };

  const handleMarkSold = async (postId) => {
    if (!window.confirm("Mark this post as sold?")) return;
    // TODO: wire to backend endpoint PATCH /api/posts/:id/status
    setPosts(
      posts.map((p) =>
        p.post_id === postId ? { ...p, status: "sold", has_meetup: false } : p
      )
    );
  };

  const handleArchive = async (postId) => {
    // TODO: wire to backend endpoint PATCH /api/posts/:id/status
    setPosts(
      posts.map((p) =>
        p.post_id === postId ? { ...p, status: "archived", has_meetup: false } : p
      )
    );
  };

  const handleRestore = async (postId) => {
    // TODO: wire to backend endpoint PATCH /api/posts/:id/status
    setPosts(
      posts.map((p) =>
        p.post_id === postId ? { ...p, status: "active" } : p
      )
    );
  };

  const handleCancelMeetup = async (postId) => {
    if (!window.confirm("Cancel the scheduled meetup? The other party will be notified.")) return;
    // TODO: wire to backend + notify the other party via messages system
    setPosts(
      posts.map((p) =>
        p.post_id === postId ? { ...p, has_meetup: false } : p
      )
    );
  };

  const counts = {
    active: posts.filter((p) => p.status === "active").length,
    archived: posts.filter((p) => p.status === "archived").length,
    sold: posts.filter((p) => p.status === "sold").length,
  };

  const filteredPosts = posts.filter((p) => p.status === filter);

  if (loading) return <p>Loading your posts...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="manage-posts">
      <div className="section-head">
        <h2>Manage Posts</h2>
        <Link to="/posts/create" className="btn-primary">
          + New Post
        </Link>
      </div>

      <div className="post-filters">
        <button
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active ({counts.active})
        </button>
        <button
          className={`filter-btn ${filter === "archived" ? "active" : ""}`}
          onClick={() => setFilter("archived")}
        >
          Archived ({counts.archived})
        </button>
        <button
          className={`filter-btn ${filter === "sold" ? "active" : ""}`}
          onClick={() => setFilter("sold")}
        >
          Sold ({counts.sold})
        </button>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="empty-state">No {filter} posts to show.</div>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map((post) => (
            <div key={post.post_id} className="post-card">
              <div className="post-image">
                <img src={post.image_url} alt={post.item_title} />
                {post.has_meetup && (
                  <span className="meetup-badge">Meetup scheduled</span>
                )}
              </div>
              <div className="post-body">
                <div className="post-title">{post.item_title}</div>
                <div className="post-desc">{post.item_description}</div>
                <div className="post-meta">
                  <span className="post-price">${post.item_price}</span>
                  <span className={`status-pill status-${post.status}`}>
                    {post.status}
                  </span>
                </div>
                <div className="post-actions">
                  <Link to={`/posts/${post.post_id}`} className="btn-small">
                    View
                  </Link>
                  {post.status === "active" && (
                    <button
                      onClick={() => handleArchive(post.post_id)}
                      className="btn-small"
                    >
                      Archive
                    </button>
                  )}
                  {post.status === "archived" && (
                    <button
                      onClick={() => handleRestore(post.post_id)}
                      className="btn-small"
                    >
                      Restore
                    </button>
                  )}
                  {post.status === "active" && (
                    <button
                      onClick={() => handleMarkSold(post.post_id)}
                      className="btn-small"
                    >
                      Mark sold
                    </button>
                  )}
                  {post.has_meetup && (
                    <button
                      onClick={() => handleCancelMeetup(post.post_id)}
                      className="btn-small btn-meetup"
                    >
                      Cancel meetup
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(post.post_id)}
                    className="btn-small btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ManagePosts;
