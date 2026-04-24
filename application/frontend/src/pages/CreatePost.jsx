import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/Navbar";
import "../styles/CreatePost.css";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [condition, setCondition] = useState("Good");
    const [imageUrl, setImageUrl] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const postData = {
            item_title: title,
            item_description: description,
            item_price: parseFloat(price),
            category_id: parseInt(categoryId),
            item_condition: condition,
            image_url: imageUrl
        };

        console.log("Post submitted:", postData);

        // setMessage("Post created successfully!");

        // clear form
        setTitle("");
        setDescription("");
        setPrice("");
        setCategoryId("");
        setCondition("Good");
        setImageUrl("");

        // when linking to backend, can redirect
        // navigate("/search");
    };

    return (
         <div>
            <NavBar />

            <div className="create-post-page">
         <div className="create-post-page">
            <NavBar />

            <div className="create-post-container">
                <h1>Create Post</h1>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Title:</label>
                        <input
                            type="text"
                            placeholder="Enter item title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            placeholder="Enter item description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                            maxLength={400}
                            required
                        />

                        {description.length >= 350 && description.length < 400 && (
                            <p className="limit-warning">{description.length}/400 character limit</p>
                        )}

                        {description.length === 400 && (
                            <p className="limit-message">Max character limit reached</p>
                        )}
                    </div>

                    <div>
                        <label>Price</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="Enter price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Category</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            required
                        >
                            <option value="">Select category</option>
                            <option value="1">Books</option>
                            <option value="2">Electronics</option>
                            <option value="3">Furniture</option>
                        </select>
                    </div>

                    <div>
                        <label>Condition</label>
                        <select
                            value={condition}
                            onChange={(e) => setCondition(e.target.value)}
                            required
                        >
                            <option value="New">New</option>
                            <option value="Like New">Like New</option>
                            <option value="Good">Good</option>
                            <option value="Fair">Fair</option>
                        </select>
                    </div>

                    <div>
                        <label>Image URL</label>
                        <input
                            type="text"
                            placeholder="Enter image URL"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                    </div>

                    <button type="submit">Create Post</button>
                </form>

                {message && <p>{message}</p>}
            </div>
        </div>  
    );
}

export default CreatePost;