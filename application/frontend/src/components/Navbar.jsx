import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    const handleSearch = async () => {
        console.log("Searching:", query, "Category:", category);
        // Connect to api here
        const params = new URLSearchParams(); 

        if (query) params.append("keyword", query);
        if (category) params.append("category_id", category);

        navigate(`/search?${params.toString()}`);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <nav className="navbar">
            {/* Dropdown categories here */}
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">All</option> {/* Value is equal to the backend's category ID */}
                <option value="1">Books</option>
                <option value="2">Furniture</option>
                <option value="3">Electronics</option>
            </select>

            {/* Search input */}
            <input
                type="text"
                placeholder="Search listings..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            {/* Search Button */}
            <button onClick={handleSearch}>
                🔍
            </button>
        </nav>
    );
};

export default Navbar;