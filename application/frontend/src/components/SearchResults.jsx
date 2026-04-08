const SearchResults = ({ results = [], count = 0 }) => {
    return (
        <div className="search-results-container">
            <p className="results-count">{count} items found</p>

            <div className="results-grid">
                {results.length > 0 ? (
                    results.map((item) => (
                        <div key={item.post_id} className="result-card">
                            <img
                                src={item.image_url}
                                alt={item.item_title}
                                className="result-image"
                            />

                            <div className="result-info">
                                <h3>{item.item_title}</h3>
                                <p>{item.item_description}</p>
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