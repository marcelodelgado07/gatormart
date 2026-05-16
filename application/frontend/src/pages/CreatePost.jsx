/**
 * CreatePost.jsx
 * Component for creating a new post.
 *
 * Author: Kyler Simmons Ayala
 */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/Navbar";
import "../styles/CreatePost.css";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [condition, setCondition] = useState("Good");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});
    
    const [photos, setPhotos] = useState([]);

    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
        }
    }, [navigate]);

    const addPhotos = (files) => {
        const imageFiles = Array.from(files)
            .filter((file) => file.type.startsWith("image/"))
            .map((file) => ({
                file,
                preview: URL.createObjectURL(file),
            }));

        setPhotos((prevPhotos) => {
            const combinedPhotos = [...prevPhotos, ...imageFiles];
            return combinedPhotos.slice(0, 4);
        });
    };

    const handlePhotoUpload = (e) => {
        addPhotos(e.target.files);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        addPhotos(e.dataTransfer.files);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!title.trim()) newErrors.title = "Required field";
        if (!description.trim()) newErrors.description = "Required field";
        if (!price) newErrors.price = "Required field";
        if (!categoryId) newErrors.categoryId = "Required field";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setMessage("");

        const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
        const token = localStorage.getItem("token");

        if (!token) {
            setMessage("You must be logged in to create a post.");
            return;
        }

        const formData = new FormData();

        formData.append("item_title", title);
        formData.append("item_description", description);
        formData.append("item_price", parseFloat(price));
        formData.append("category_id", parseInt(categoryId));
        formData.append("item_condition", condition);

        if (photos.length > 0) {
            formData.append("image", photos[0].file);
        }

        try {
            const res = await fetch(`${BASE_URL}/api/posts/`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!res.ok) {
                throw new Error("Failed to create post");
            }

            const data = await res.json();

            console.log("Post created:", data);

            setMessage("Post submitted successfully!");

            setTitle("");
            setDescription("");
            setPrice("");
            setCategoryId("");
            setCondition("Good");
            setPhotos([]);

            navigate("/Post-Submitted");
        } catch (err) {
            console.error("Error creating post:", err);
            setMessage("Could not create post.");
        }
    };

    const removePhoto = (indexToRemove) => {
        setPhotos((prevPhotos) => 
            prevPhotos.filter((_, index) => index !== indexToRemove)
        );
    }

    return (
        <div>
            <NavBar />

            <div className="create-post-page">
                <div className="create-post-container">
                    <h1>Create Post</h1>


                    <form onSubmit={handleSubmit} className="create-post-form">

                        <div className="form-right">
                            <label>Photos: (Up to 4)</label>

                            <div
                                className="photo-cell-container"
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                            >
                                {[0, 1, 2, 3].map((index) => (
                                    <label key={index} className="photo-cell">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            hidden
                                            onChange={handlePhotoUpload}
                                        />

                                        {photos[index] ? (
                                            <div className="photo-preview-cell">
                                                <img
                                                    src={photos[index].preview}
                                                    alt={`Preview ${index + 1}`}
                                                />

                                                <div className="photo-name">
                                                    {photos[index].file.name}
                                                </div>

                                                <button
                                                    type="button"
                                                    className="remove-photo-btn"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        removePhoto(index);
                                                    }}
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="empty-photo-cell">
                                                <span className="drop-icon">📷</span>
                                                <p>Photo {index + 1}</p>
                                                <small>Click or drag</small>
                                            </div>
                                        )}
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="form-left">
                            <div>
                                <label>
                                    Title <span className="required-star">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter item title"
                                    value={title}
                                    onChange={(e) => {
                                        setTitle(e.target.value);

                                        setErrors((prevErrors) => ({
                                            ...prevErrors,
                                            title: e.target.value.trim() ? "" : "Required field",
                                        }));
                                    }}
                                />
                            </div>

                            <div>
                                <label>
                                    Description <span className="required-star">*</span>
                                </label>
                                <textarea
                                    placeholder="Enter item description"
                                    value={description}
                                    onChange={(e) => {
                                        setDescription(e.target.value);

                                        setErrors((prevErrors) => ({
                                            ...prevErrors,
                                            description: e.target.value.trim() ? "" : "Required field",
                                        }));
                                    }}
                                    maxLength={400}
                                />

                                {description.length >= 350 && description.length < 400 && (
                                    <p className="limit-warning">
                                        {description.length}/400 character limit
                                    </p>
                                )}

                            </div>

                            <div>
                                <label>
                                    Price <span className="required-star">*</span>
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    placeholder="Enter price"
                                    value={price}
                                    onChange={(e) => {
                                        setPrice(e.target.value);

                                        setErrors((prevErrors) => ({
                                            ...prevErrors,
                                            price: e.target.value.trim() ? "" : "Required field",
                                        }));
                                    }}
                                />
                            </div>

                            <div>
                                <label>
                                    Category <span className="required-star">*</span>
                                </label>
                                <select
                                    value={categoryId}
                                    onChange={(e) => {
                                        setCategoryId(e.target.value);

                                        setErrors((prevErrors) => ({
                                            ...prevErrors,
                                            categoryId: e.target.value.trim() ? "" : "Required field",
                                        }));
                                    }}
                                >
                                    <option value="">Select category</option>
                                    <option value="1">Books</option>
                                    <option value="2">Electronics</option>
                                    <option value="3">Furniture</option>
                                </select>
                            </div>

                            <div>
                                <label>Condition:</label>
                                <select
                                    value={condition}
                                    onChange={(e) => setCondition(e.target.value)}
                                >
                                    <option value="New">New</option>
                                    <option value="Like New">Like New</option>
                                    <option value="Good">Good</option>
                                    <option value="Fair">Fair</option>
                                </select>
                            </div>

                            <button type="submit">Create Post</button>
                        </div>

                    </form>
                    {message && <p className="success-message">{message}</p>}
                </div>
            </div>
        </div>
    );
}

export default CreatePost;
