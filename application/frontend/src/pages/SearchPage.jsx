// REVIEW: Add a header comment describing the component's purpose and functionality.

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import SearchResults from "../components/SearchResults";



function SearchPage() {
    const location = useLocation();
    const [results, setResults] = useState([]);
    const [count, setCount] = useState(0);

    useEffect(() => {
        const fetchResults = async () => {
            // REVIEW: location.search is forwarded to the API without validation.
            // Relies entirely on the backend to reject bad inputs. Consider at least
            // stripping unexpected params on the frontend.
            const queryString = location.search;
            const url = `/api/posts/search${queryString}`;

            console.log("location.search:", location.search);
            console.log("fetching URL:", url);

            try {
                // REVIEW: Missing res.ok check before res.json(). A 4xx/5xx response silently
                // shows 0 results instead of an error message. Add: if (!res.ok) throw new Error(...)
                const res = await fetch(url);
                const data = await res.json();

                console.log("backend response:", data);

                // REVIEW: No loading or error state. On slow connections the user sees empty results
                // with no feedback. Add isLoading and error states, and display them in the UI.
                setResults(data.results || []);
                setCount(data.count || 0);
            } catch (err) {
                console.error("Error fetching results:", err);
            }
        };

        fetchResults();
    }, [location.search]);

    return (
        <div>
            <Navbar />
            <SearchResults results={results} count={count} />
        </div>
    );
}

export default SearchPage;