// REVIEW: I suggest adding a header comment. It's helpful to include a component description,
// author, and any notable modifications (e.g., search/category added by whom).

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
    // REVIEW: Category holds a raw DB category_id. It's tightly coupled to hardcoded <option> values below.
    // Consider fetching categories from /api/categories so this stays in sync with the database.
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || ("null"));
    const isLoggedIn = !!user;

    // REVIEW: The comment "Connect to api here" is wrong — no API call happens here.
    // This function builds URL params and navigates; the actual fetch is in SearchPage.jsx.
    // Be sure to remove or correct this comment.
    const handleSearch = (e) => {
        e.preventDefault();
        // Connect to api here
        const params = new URLSearchParams(); 

        // REVIEW: Since the param names "keyword" and "category_id" must match what SearchPage reads
        // and what the backend /api/posts/search expects, it's worth adding a note to surface this dependency.
        // (think back to the naming of data in the M2 Data section). For example, "category_id" matches 
        // what is in the M2 Data section.
        if (query.trim()) params.append("keyword", query.trim());
        if (category) params.append("category_id", category);

        navigate(`/search?${params.toString()}`);
    };

    const handleCreatePost = () => {
        if (isLoggedIn) {
            navigate("/create-post");
        } else {
            navigate("/login");
        }
    };

    const handleAccount = () => {
        if (isLoggedIn) {
            navigate("/user");
        } else {
            navigate("/login");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <button
                    type="button"
                    className="navbar-logo-button"
                    onClick={() => navigate("/")}
                >
                    <img src={logo} alt="Home" className="navbar-logo" />
                </button>

                <form onSubmit={handleSearch} className="navbar-search">
                    {/*
                    REVIEW: Category IDs (1, 2, 3) are hardcoded magic numbers tied to DB records.
                    Define as named constants (e.g., CATEGORY_BOOKS = 1) or fetch from /api/categories.
                    */}
                    <select
                        className="navbar-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All</option>
                        <option value="1">Books</option>
                        <option value="2">Electronics</option>
                        <option value="3">Furniture</option>
                    </select>

                    <input
                        className="navbar-input"
                        type="text"
                        placeholder="Search listings..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        //REVIEW: 40 is a magic number — extract as a named constant and add a comment 
                        //explaining the limit (DB constraint? UX choice?)
                        maxLength={40}
                    />

                    <button type="submit" className="navbar-button navbar-search-button">
                        🔍
                    </button>
                </form>
            </div>

            <div className="navbar-right">
                <button
                    type="button"
                    className="navbar-button"
                    onClick={handleCreatePost}
                >
                    Create Post
                </button>

                {isLoggedIn ? (
                    <>
                    <span className="navbar-greeting">
                        {/* 
                        REVIEW: Make sure you add a comment confirming this matches with the M2 Document
                        */}
                        Hi, {user.display_name || "User"}
                    </span>

                        <button
                            type="button"
                            className="navbar-button"
                            onClick={handleAccount}
                        >
                            Account
                        </button>

                        <button
                            type="button"
                            className="navbar-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            type="button"
                            className="navbar-button"
                            onClick={() => navigate("/login")}
                        >
                            Login
                        </button>

                        <button
                            type="button"
                            className="navbar-button"
                            onClick={() => navigate("/register")}
                        >
                            Register
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;