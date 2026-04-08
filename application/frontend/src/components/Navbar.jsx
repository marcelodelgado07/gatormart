import { useState } from "react";

const Navbar = () => {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");

    const handleSearch = () => {
        console.log("Searching:", query, "Category:", category);
        // Connect to api here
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
                <option value="All">All</option>
                <option value="Books">Books</option>
                <option value="Furniture">Furniture</option>
                <option value="Electronics">Electronics</option>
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