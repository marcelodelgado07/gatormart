import React from "react";
import "../styles/Home.css";

function Home() {

    const teamMember = [
        "Joe Bowen",
        "Kyler Ayala",
        "Bart Beltran",
        "Guiran Liu",
        "Marcelo Delgado",
        "Andres Pineda",
        "Binrong Zhu"
    ];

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
                        {teamMember.map((name) => (
                            <div className="grid-cell" key={name}>
                                <button className="grid-button">{name}</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;