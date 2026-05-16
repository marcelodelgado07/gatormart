import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { teamMembers } from "../template/TeamData";
import "../styles/Home.css";

function Home() {

    const navigate = useNavigate();

    const [results, setResults] = useState([]);

    {/* API call */}
    useEffect(() => {
        const fetchPosts = async () => {
            const BASE_URL = import.meta.env.VITE_API_URL;
            const res = await fetch(`${BASE_URL}/api/posts/search`);
            const data = await res.json();
            setResults(data.results);
        };
        fetchPosts();
    }, []);

    return (
        <div className="home-page">
            <main className="home-container">
                <section className="home-hero">
                    <h1>Gator Mart</h1>
                    <p>
                        One students trash or oversized couch is another students treasure!
                        This is a website that makes getting rid of your extra belongings that
                        you can't fit in you car on the way back home. Buy and sell unwanted items
                        with other SFSU students on campus.
                    </p>

                    <div className="hero-buttons">
                        <button>Browse Listing</button>
                        <button className="secondary-btn">Learn More</button>
                    </div>
                </section>

                <div className="home-layout">
                    <aside className="home-sidebar">
                        <div className="sidebar-card">
                            <h3>Filters</h3>

                            <label>Price Range</label>
                            <div className="price-inputs">
                                <input placeholder="Min" />
                                <input placeholder="Max" />
                            </div>

                            <label>Condition</label>
                            <div className="checkbox-group">
                                <label><input type="checkbox" /> New</label>
                                <label><input type="checkbox" /> Like New</label>
                                <label><input type="checkbox" /> Well Used</label>
                            </div>
                        </div>

                        <div className="sidebar-card">
                            <h3>Currently Available</h3>
                            <p>Furniture</p>
                            <p>Textbooks</p>
                            <p>Electronics</p>
                            <p>Home Decor</p>
                            <p>clothing</p>
                        </div>
                    </aside>

                    <section className="postings-section">
                        <div className="section-header">
                            <h2>Recent Postings</h2>
                            <select>
                                <option>Newest First</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        <div className="post-grid">
                            {results.map((item) => (
                                <div className="post-card" key={item.post_id}>
                                    <div className="post-image-wrapper">
                                        <img src={item.image_url} alt={item.item_title}/>
                                        <span className="price-tag">${item.item_price}</span>
                                    </div>

                                    <div className ="post-info">
                                        <h3>{item.item_title}</h3>
                                        <p>{item.item_description}</p>
                                        <button onClick={() => navigate(`/posts/${item.post_id}`)}>
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <section className="team-section">
                    <h2>Meet the Team</h2>

                    <div className="team-grid">
                        {teamMembers.map((member) => (
                            <button
                                className="team-box"
                                key={member.slug}
                                onClick={() => navigate(`/about/${member.slug}`)}
                            >
                                {member.name}
                            </button>
                            ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Home;