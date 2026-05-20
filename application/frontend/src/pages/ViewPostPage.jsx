// REVIEW: Add a header comment describing the component's purpose and functionality.

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/ViewPostPage.css";

function ViewPostPage() {
    // REVIEW: postId is used as a string (line 47) in one fetch and as Number(postId) (line 257)
    // in another. Pick one consistent approach — use Number(postId) everywhere to be explicit.
    const { postId } = useParams();
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");
    // REVIEW: BASE_URL is declared 3 times (lines 9, 37, 67) with inconsistent handling —
    // only line 9 strips the trailing slash. The inner declarations shadow the outer one.
    // Declare BASE_URL once at component scope and remove the duplicate declarations.
    const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
    /**
     * fixing imge demo issue
     * Guiran
     */

    const getImageUrl = (url) => {
    if (!url) return "/placeholder-image.png";
    const firstUrl = url.split(",")[0].trim();
    if (firstUrl.startsWith("http")) return firstUrl;
    return `${BASE_URL}${firstUrl}`;
};
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [meetupSent, setMeetupSent] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [meetupMessage, setMeetupMessage] = useState("");

    const handleMeetupSubmit = async (e) => {
        e.preventDefault();

        if (!currentUser) {
            navigate("/login");
            return;
        }

        try {
            const BASE_URL = import.meta.env.VITE_API_URL;
            const token = localStorage.getItem("token");

            const res = await fetch(`${BASE_URL}/api/meetup_requests`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    post_id: postId,
                    message: meetupMessage,
                }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(data.detail || "Failed to send meetup request");
            }

            setMeetupSent(true);
            setMeetupMessage("");
        } catch (err) {
            console.error("Error sending meetup request:", err);
            alert(err.message || "Could not send meetup request.");
        }
    };

    useEffect(() => {
    const BASE_URL = import.meta.env.VITE_API_URL;

    const fetchPost = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await fetch(`${BASE_URL}/api/posts/${postId}`);

            if (!res.ok) {
                throw new Error("Failed to fetch post");
            }

            const data = await res.json();

            setPost(data);

            // REVIEW: firstImage is computed but never used. This is dead code — remove it.
            const firstImage =
            data.images?.[0] ||
            (data.image_url ? data.image_url.split(",")[0].trim() : "/placeholder-image.png");

        } catch (err) {
            console.error("Error:", err);
            setError("Could not load post.");
        } finally {
            setLoading(false);
        }
    };

    fetchPost();
}, [postId]);


    if (loading) {
        return (
            <div className="page">
                <div className="view-post-status">Loading post...</div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="page">
                <div className="view-post-status">{error || "Post not found."}</div>
            </div>
        );
    }

    const images = post.image_url
    ? post.image_url.split(",").map(url => getImageUrl(url.trim()))
    : [];
    
    const mainImage = selectedImage || images[0] || "/placeholder-image.png";
    // REVIEW: post.title, post.description, post.price are always undefined — the backend
    // uses item_title, item_description, item_price. Remove the dead first fallbacks.
    const title = post.title || post.item_title || "Untitled Post";
    const description = post.description || post.item_description || "No description available.";
    const price = post.price ?? post.item_price ?? 0;
    const categoryName = post.category_name || "Category";

    const currentImageIndex = images.indexOf(mainImage);

    const handlePrevImage = () => {
        const newIndex = currentImageIndex <= 0 ? images.length - 1 : currentImageIndex - 1;
        setSelectedImage(images[newIndex]);
    };

    const handleNextImage = () => {
        const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
        setSelectedImage(images[newIndex]);
    };

    return (
        <div className="page">

            <main className="view-post-page">
                <div className="breadcrumb-row">
                    <span>Home</span>
                    <span>/</span>
                    <span>{categoryName}</span>
                    <span>/</span>
                    <span className="current">{title}</span>
                </div>

                <section className="hero-row">
                    <div>
                        <h1 className="post-title">{title}</h1>
                        <p className="post-meta">
                            Posted {post.created_at ? new Date(post.created_at).toLocaleDateString() : "Recently"}
                        </p>
                    </div>

                    <div className="price-box">
                        <span className="price-label">Price</span>
                        <span className="price-value">${Number(price).toFixed(2)}</span>
                    </div>
                </section>

                <section className="view-post-grid">
                    <div className="left-column">
                        <section className="image-gallery">
                            <div className="main-image-wrapper">
                                {images.length > 1 && (
                                    <button
                                        type="button"
                                        className="image-nav-btn left-btn"
                                        onClick={handlePrevImage}
                                    >
                                        ‹
                                    </button>
                                )}
                                <img
                                    src={getImageUrl(mainImage)}
                                    alt={title}
                                    className="main-image"
                                />

                                {images.length > 1 && (
                                    <button
                                        type="button"
                                        className="image-nav-btn right-btn"
                                        onClick={handleNextImage}
                                    >
                                        ›
                                    </button>

                                )}
                            </div>

                            {images.length > 0 && (
                                <div className="thumbnail-grid">
                                    {images.slice(0, 5).map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt={`${title} ${index + 1}`}
                                            className={`thumbnail ${mainImage === img ? "active-thumbnail" : ""}`}
                                            onClick={() => setSelectedImage(img)}
                                        />
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="description-section">
                            <h2>Description</h2>
                            <p>{description}</p>
                        </section>
                    </div>

                    <aside className="right-column">
                        <div className="seller-card">
                            <h3>Seller Information</h3>
                            <p><strong>Name:</strong> {post.seller_name || "Unknown Seller"}</p>
                            <p>
                                <strong>Email:</strong>{" "}
                                {currentUser ? (
                                    post.seller_email || "Not available"
                                ) : (
                                    <span style={{ color: "gray" }}>Login to view seller email</span>
                                )}
                            </p>

                            <button
                                type="button"
                                className="contact-btn"
                                onClick={() => {
                                    if (!currentUser) {
                                        navigate("/login");
                                    } else if (post.seller_email) {
                                        window.location.href = `mailto:${post.seller_email}`;
                                    }
                                }}
                            >
                                Contact Seller
                            </button>
                            <button
                            className="btn-primary"
                            onClick={async () => {
                            if (!currentUser) {
                            navigate("/login");
                            return;
                            }
                                
                            const token = localStorage.getItem("token");
                            const res = await fetch(`${BASE_URL}/api/conversations`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({ post_id: Number(postId) }),
                            });
                            if (res.ok) {
                            // REVIEW: Leftover development note — remove before merging.
                            navigate("/account"); // or wherever UserPage lives — adjust the route
                            }
                        }}
                     >
                      Message Seller
                        </button>
                        </div>                                
                        <div className="meetup-card">
                            <h3>Request a Meetup</h3>

                            <form onSubmit={handleMeetupSubmit} className="meetup-form">

                                {meetupSent && (
                                    <div className="meetup-success">
                                        Meetup request sent!
                                    </div>
                                )}

                                    <div className="form-group">
                                        <label>Message to Seller</label>
                                        <textarea
                                            rows="5"
                                            placeholder="Add Message..."
                                            value={meetupMessage}
                                            onChange={(e) => setMeetupMessage(e.target.value)}
                                        />
                                    </div>


                                <div className="form-group">
                                    <button type="submit" className="meetup-btn">
                                        Send Meetup Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </aside>
                </section>
            </main>
        </div>
    );
}

export default ViewPostPage;
