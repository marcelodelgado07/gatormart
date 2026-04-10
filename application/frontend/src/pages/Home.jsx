import React from "react";
import { useNavigate } from "react-router-dom";
import { teamMembers } from "../template/TeamData";
import "../styles/Home.css";

function Home() {

    const navigate = useNavigate();

// FAKE DATA FOR TESTING PURPOSES ONLY - DELETE THIS BEFORE CONNECTING TO BACKEND
    const fakeResults = [
        {
            post_id: 1,
            item_title: "Java Textbook",
            item_description: "Used textbook in good condition",
            item_price: 20,
            image_url: "https://via.placeholder.com/150"
        },
        {
            post_id: 2,
            item_title: "Desk Chair",
            item_description: "Comfortable chair for studying",
            item_price: 35,
            image_url: "https://via.placeholder.com/150"
        },
        {
            post_id: 3,
            item_title: "Laptop",
            item_description: "Secondhand electronics item",
            item_price: 250,
            image_url: "https://via.placeholder.com/150"
        }
    ];
// END OF FAKE DATA -------------------------------------------------------------

    return (
        <div className="page">

            {/*Title box*/}
            <section className="top-half">
                <div className="picture-overlay">
                    <h1 className="title">Software Engineering class SFSU</h1>
                    <h2 className="subtitle">Spring, 2026</h2>
                    <h3 className="subtitle">Section 01</h3>
                    <h4 className="subtitle">Team 3</h4>
                </div>
            </section>

            {/*About section*/}
            <section className="middle-block">
                <div className="middle-inner">
                    <div className="section-label">About:</div>
                    <div className="about-text">
                        One students trash or oversized couch is another students treasure!
                        This is a website that makes getting rid of your extra belongings that
                        you can't fit in you car on the way back home. Buy and sell unwanted
                        items with other SFSU students on campus.
                    </div>
                </div>
            </section>

            {/*Team section*/}
            <section className="bottom-half">
                <div className="team-inner">
                    <div className="team-label">Meet the Team:</div>
                    <div className="grid-container">
                        {teamMembers.map((member) => (
                            <div className="grid-cell" key={member.slug}>
                                <button className="grid-button"
                                onClick={() => navigate(`/about/${member.slug}`)}>
                                    {member.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;