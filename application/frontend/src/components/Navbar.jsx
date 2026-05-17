import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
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
            <button
                type="button"
                onClick={() => navigate("/")}
            >
                Home
            </button>
        
            {/* Dropdown categories here */}
            <form onSubmit={handleSearch}>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All</option> {/* Value is equal to the backend's category ID */}
                    <option value="1">Books</option>
                    <option value="2">Electronics</option>
                    <option value="3">Furniture</option>
                </select>

                {/* Search input */}
                <input
                    type="text"
                    placeholder="Search listings..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                {/* Search Button */}
                <button type="submit">
                    🔍
                </button>
            </form>

            <button
                type="button"
                onClick={handleCreatePost}
            >
                Create Post
            </button>

            {isLoggedIn ? (
                <>
                    <span>
                        Hi, {user.display_name || "User"}
                    </span>

                    <button
                        type="button"
                        onClick={handleAccount}
                    >
                        Account
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </>
            ) : (
                <>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
            
                     {/* Account Management button - added by Guiran Liu */}
                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </>
                )}
        </nav>
    );
};

export default Navbar;