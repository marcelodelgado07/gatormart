import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [unreadCount, setUnreadCount] = useState(3); // Mock data - will replace with API later
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        // Connect to api here
        const params = new URLSearchParams(); 

        if (query.trim()) params.append("keyword", query.trim());
        if (category) params.append("category_id", category);

        navigate(`/search?${params.toString()}`);
    };

    return (
        <nav className="navbar">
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

            {/* Messages Tab with Badge */}
            <Link to="/messages" className="navbar-messages-tab">
                <span>Messages</span>
                {unreadCount > 0 && (
                    <span className="messages-badge">{unreadCount}</span>
                )}
            </Link>
        </nav>
    );
};

export default Navbar;