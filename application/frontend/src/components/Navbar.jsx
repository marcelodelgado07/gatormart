import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || ("null"));
    const isLoggedIn = !!user;

    const handleSearch = (e) => {
        e.preventDefault();
        // Connect to api here
        const params = new URLSearchParams(); 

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