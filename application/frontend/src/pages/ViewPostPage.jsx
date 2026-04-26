import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/ViewPostPage.css";
import macBook1 from "../assets/MacBook_16_1.png";
import macBook2 from "../assets/MacBook_16_2.png";
import macBook3 from "../assets/MacBook_16_3.png";
import macBook4 from "../assets/MacBook_16_4.png";

function ViewPostPage() {
    const { postId } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [meetupSent, setMeetupSent] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [meetupLocation, setMeetupLocation] = useState("");
    const [meetupDateTime, setMeetupDateTime] = useState("");
    const [meetupMessage, setMeetupMessage] = useState("");

    const handleMeetupSubmit = (e) => {
        e.preventDefault();

        if (!meetupSent) {
            // First click: submit the meetup request
            console.log("Meetup request submitted:", {
                postId,
                location: meetupLocation,
                dateTime: meetupDateTime,
            });
            setMeetupSent(true);
        } else {
            // Second click: send the message
            console.log("Message sent to seller:", {
                postId,
                message: meetupMessage,
            });
            // Optional: clear the textarea after sending
            setMeetupMessage("");
            alert("Message sent to seller!");
        }
    };

    // useEffect(() => {
    //     console.log("postId:", postId);
    //     console.log("fetch URL:", `/api/posts/${postId}`);
    //     const fetchPost = async () => {
    //         try {
    //             setLoading(true);
    //             setError("");
    //
    //             const res = await fetch(`http://localhost:8000/api/posts/${postId}`);
    //             if (!res.ok) {
    //                 throw new Error("Failed to fetch post");
    //             }
    //
    //             const data = await res.json();
    //             setPost(data);
    //         } catch (err) {
    //             console.error("Error fetching post:", err);
    //             setError("Could not load post.");
    //         } finally{
    //             setLoading(false);
    //         }
    //     };
    //
    //     fetchPost();
    // }, [postId]);
    useEffect(() => {
        console.log("postId:", postId);

        const fetchPost = async () => {
            try {
                setLoading(true);
                setError("");

                // MOCK DATA
                const fakePost = {
                    title: "MacBook Pro 16-inch",
                    description: "Like new MacBook Pro, barely used. Comes with charger.",
                    price: 1800,
                    created_at: new Date().toISOString(),
                    category_name: "Electronics",
                    seller_name: "John Doe",
                    seller_email: "john@example.com",
                    images: [
                        macBook1,
                        macBook2,
                        macBook3,
                        macBook4
                    ]
                };

                // simulate delay
                setTimeout(() => {
                    setPost(fakePost);
                    setSelectedImage(fakePost.images[0]);
                    setLoading(false);
                }, 500);

            } catch (err) {
                console.error("Error:", err);
                setError("Could not load post.");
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

    const images = post.images || [];
    const mainImage = images[0] || "/placeholder-image.png";

    return (
        <div className="page">

            <main className="view-post-page">
                <div className="breadcrumb-row">
                    <span>Home</span>
                    <span>/</span>
                    <span>{post.category_name || "Category"}</span>
                    <span>/</span>
                    <span className="current">{post.title}</span>
                </div>

                <section className="hero-row">
                    <div>
                        <h1 className="post-title">{post.title}</h1>
                        <p className="post-meta">
                            Posted {post.created_at ? new Date(post.created_at).toLocaleDateString() : "Recently"}
                        </p>
                    </div>

                    <div className="price-box">
                        <span className="price-label">Price</span>
                        <span className="price-value">${Number(post.price).toFixed(2)}</span>
                    </div>
                </section>

                <section className="view-post-grid">
                    <div className="left-column">
                        <section className="image-gallery">
                            <div className="main-image-wrapper">
                                <img
                                    src={selectedImage || post.images[0]}
                                    alt={post.title}
                                    className="main-image"
                                />
                            </div>

                            {images.length > 1 && (
                                <div className="thumbnail-grid">
                                    {images.slice(1, 5).map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt={`${post.title} ${index + 2}`}
                                            className={`thumbnail ${selectedImage === img ? "active-thumbnail" : ""}`}
                                            onClick={() => setSelectedImage(img)}
                                        />
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="description-section">
                            <h2>Description</h2>
                            <p>{post.description}</p>
                        </section>
                    </div>

                    <aside className="right-column">
                        <div className="seller-card">
                            <h3>Seller Information</h3>
                            <p><strong>Name:</strong> {post.seller_name || "Unknown Seller"}</p>
                            <p><strong>Email:</strong> {post.seller_email || "Not available"}</p>
                            <button className="contact-btn">Contact Seller</button>
                        </div>

                        <div className="meetup-card">
                            <h3>Request a Meetup</h3>

                            <form onSubmit={handleMeetupSubmit} className="meetup-form">

                                {meetupSent && (
                                    <div className="meetup-success">
                                        ✅ Meetup request sent! You can now send a message to the seller below.
                                    </div>
                                )}

                                <div className="form-group">
                                    <label>Meetup Location</label>
                                    <select
                                        required
                                        value={meetupLocation}
                                        onChange={(e) => setMeetupLocation(e.target.value)}
                                        disabled={meetupSent}
                                    >
                                        <option value="">Select a location</option>
                                        <option value="library">Campus Library</option>
                                        <option value="student-center">Student Center</option>
                                        <option value="bookstore">Campus Bookstore</option>
                                        <option value="cafeteria">Cafeteria</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Preferred Date & Time</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={meetupDateTime}
                                        onChange={(e) => setMeetupDateTime(e.target.value)}
                                        disabled={meetupSent}
                                    />
                                </div>

                                {meetupSent && (
                                    <div className="form-group">
                                        <label>Message to Seller</label>
                                        <textarea
                                            rows="5"
                                            placeholder="Add Message..."
                                            value={meetupMessage}
                                            onChange={(e) => setMeetupMessage(e.target.value)}
                                        />
                                    </div>
                                )}

                                <div className="form-group">
                                    <button type="submit" className="meetup-btn">
                                        {meetupSent ? "Send Message" : "Submit Meetup Request"}
                                    </button>

                                    {!meetupSent && (
                                        <p className="meetup-note">
                                            You can send a message after submitting a meetup request.
                                        </p>
                                    )}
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
