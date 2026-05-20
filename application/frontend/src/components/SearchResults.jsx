// REVIEW: Remove commented-out original component (lines 1–31) — it belongs in git history.
// The modification note (lines 40–42) should move to the top of the file as a proper header.

// const SearchResults = ({ results = [], count = 0 }) => {
//     return (
//         <div className="search-results-container">
//             <p className="results-count">{count} items found</p>

//             <div className="results-grid">
//                 {results.length > 0 ? (
//                     results.map((item) => (
//                         <div key={item.post_id} className="result-card">
//                             <img
//                                 src={item.image_url}
//                                 alt={item.item_title}
//                                 className="result-image"
//                             />

//                             <div className="result-info">
//                                 <h3>{item.item_title}</h3>
//                                 <p>{item.item_description}</p>
//                                 <p className="price">${item.item_price}</p>
//                             </div>
//                         </div>
//                     ))
//                 ) : (
//                     <p>No items found.</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default SearchResults;








// Modified by: Guiran Liu
// Reason: Added onClick navigation to post detail page (/posts/:post_id)
// so users can click a search result card to view full post details.

import { useNavigate } from "react-router-dom";

const SearchResults = ({ results = [], count = 0 }) => {
    const navigate = useNavigate();
    const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

    // REVIEW: No comment explaining why the URL is split on comma.
    // If the DB stores multiple images as a comma-separated string, say so here.
    // e.g., "// image_url may contain comma-separated paths; take the first one"
    const getImageUrl = (url) => {
        // REVIEW: Hardcoded placeholder path. Extract as a named constant and confirm
        // the file exists in the public directory.

        if (!url) return "/placeholder-image.png";
        const firstUrl = url.split(",")[0].trim();
        if (firstUrl.startsWith("http")) return firstUrl;
        return `${BASE_URL}${firstUrl}`;
    };
        
    return (
        <div className="search-results-container">
            <p className="results-count">{count} items found</p>
            <div className="results-grid">
                {results.length > 0 ? (
                    results.map((item) => (
                        <div 
                            key={item.post_id} 
                            className="result-card"
                            // REVIEW: Route defined as /posts/:postId (camelCase) but navigated using item.post_id (snake_case).
                            // Naming is inconsistent — worth noting the mismatch even though navigation works correctly.
                            onClick={() => navigate(`/posts/${item.post_id}`)}
                            style={{ cursor: "pointer" }}
                        >
                            <img
                                src={getImageUrl(item.image_url)}
                                alt={item.item_title}
                                className="result-image"
                            />
                            <div className="result-info">
                                <h3>{item.item_title}</h3>
                                {/* REVIEW: item_description has no length cap. Long descriptions will break the card layout.
                                    Consider CSS line-clamp or truncating to a max character count. 
                                */}
                                <p>{item.item_description}</p>
                                {/* REVIEW: item_price is unformatted. Use item_price.toFixed(2) or Intl.NumberFormat
                                    to ensure consistent display like "$10.50" instead of "$10.5". 
                                */}
                                <p className="price">${item.item_price}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No items found.</p>
                )}
            </div>
        </div>
    );
};
export default SearchResults;