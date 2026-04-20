import { useState, useEffect } from "react";

const UserPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
                // Remove deleted post from UI without refetching
                setPosts(posts.filter((post) => post.post_id !== postId));
            } else {
                alert("Failed to delete post.");
            }
        } catch (err) {
            alert("Error deleting post.");
        }
    };

    if (loading) return <p>Loading your posts...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="user-page">
            <h1>My Account</h1>

            <section className="user-posts">
                <h2>My Posts</h2>
                {posts.length === 0 ? (
                    <p>You have no posts yet.</p>
                ) : (
                    <div className="results-grid">
                        {posts.map((post) => (
                            <div key={post.post_id} className="result-card">
                                <img
                                    src={post.image_url}
                                    alt={post.item_title}
                                    className="result-image"
                                />
                                <div className="result-info">
                                    <h3>{post.item_title}</h3>
                                    <p>{post.item_description}</p>
                                    <p className="price">${post.item_price}</p>
                                    <p>Status: {post.status}</p>
                                </div>
                                <div className="post-actions">
                                    <button
                                        onClick={() => handleDelete(post.post_id)}
                                        className="btn-delete"
                                    >
                                        Delete
                                    </button>
                                    {/* TODO: Mark as sold, Cancel meetup buttons go here */}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default UserPage;
