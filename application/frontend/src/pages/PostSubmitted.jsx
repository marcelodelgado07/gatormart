/**
 * PostSubmitted.jsx
 * Confirmation page displayed after a user successfully submits a new post.
 *
 * Author: Kyler Simmons Ayala
 */
import { useState } from "react";
import NavBar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function PostSubmitted() {
    const navigate = useNavigate();

    return (
        <div className="post-submitted-page">
            <NavBar />
            <div className="confirmation-container">
                <h1 className="confirmation-title">Post Submitted Successfully!</h1>
                <p className="confirmation-message">
                    Your post has been submitted and will be available to view after an ADMIN approval.
                </p>
                
                    
                
            </div>
        </div>
    )
};

export default PostSubmitted;
