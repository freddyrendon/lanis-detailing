import React from "react";
import { Helmet } from "react-helmet";
import "../../css/AboutUsPage.css";

const About = () => {
    const sections = [
        {
            text: "At Lani's Auto Detailing, detailing is done out of passion and love for cars. Located in the heart of Brooklyn, NYC, I focus on protecting and maintaining your vehicle to keep it in tip-top shape. With years of experience and a deep appreciation for all things automotive, I treat every vehicle with the care and attention it deserves, delivering results that speak for themselves.",
            imgSrc: "/images/About-Us-foto.png",
            imgAlt: "Detailing services",
        },
        {
            text: "My name is Kevin Rendon, and I am the founder and sole operator of Lani's Auto Detailing. Growing up in Brooklyn, my passion for cars started at a young age. I began detailing my own car and soon realized the immense satisfaction of seeing a vehicle transform through detailing. This passion led me to start Lani's Auto Detailing, where I bring the same level of care and attention to my clients' vehicles that I gave to my first detailing projects.",
            imgSrc: "/images/About-Us-foto.png",
            imgAlt: "Founder Kevin Rendon",
        },
        {
            text: "At Lani's Auto Detailing, my values consist of restoring, protecting, and maintaining my clients' vehicles. I value my clients as they are my number one priority. Client satisfaction is of utmost importance to me. Building trust and maintaining open communication are crucial parts of building relationships with my clients. I believe in continual growth and improvement to offer the best customer service every day.",
            imgSrc: "/images/About-Us-foto.png",
            imgAlt: "Detailing work",
        },
    ];

    return (
        <div className="about-page">
            <Helmet>
                <title>About Us | Lani's Auto Detailing</title>
                <meta name="description" content="Learn more about Lani Auto Detailing, our mission, and our team." />
            </Helmet>
            <div className="about-container">
                {sections.map((section, index) => (
                    <div className={`about-section ${index % 2 !== 0 ? 'reverse' : ''}`} key={index}>
                        <div className="about-text">
                            {index === 0 && <h2>About Us</h2>}
                            <p>{section.text}</p>
                        </div>
                        <div className="about-image">
                            <img src={section.imgSrc} alt={section.imgAlt} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;