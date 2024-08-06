import React from "react";
import { Helmet } from "react-helmet";
import "../../css/AboutUsPage.css";

const About = () => {
	const sections = [
		{
			text: "At Lani's Auto Detailing, we are driven by a passion for cars and a commitment to excellence. Located in the heart of Brooklyn, NYC, our mission is to protect and maintain your vehicle, ensuring it stays in pristine condition. With years of experience and a deep appreciation for all things automotive, we treat every vehicle with the care and attention it deserves, delivering results that truly shine.",
			imgSrc: "/images/About-Us-foto.png",
			imgAlt: "Detailing services",
		},
		{
			text: "At Lani's Auto Detailing, we are dedicated to restoring, protecting, and maintaining your vehicle with the highest standards. Our founder's passion for cars began at a young age, evolving from personal detailing projects to a professional commitment to excellence. This passion drives us to bring the same level of care and attention to every vehicle we service.",
			imgSrc: "/images/About-Us-foto.png",
			imgAlt: "Founder Kevin",
		},
		{
			text: "Our core values are centered around customer satisfaction, trust, and open communication. We prioritize our clients, aiming to build lasting relationships through excellent service and continual improvement. We are committed to offering the best customer experience, ensuring every detail is handled with professionalism and care.",
			imgSrc: "/images/About-Us-foto.png",
			imgAlt: "Detailing work",
		},
	];

	return (
		<div className="about-page elementor-align-center">
			<Helmet>
				<title>About Us | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Learn more about Lani Auto Detailing, our mission, and our team."
				/>
			</Helmet>
			<div className="about-container">
				<h2 className="main-page-title">About Us</h2>
				{sections.map((section, index) => (
					<div
						className={`about-section ${index % 2 !== 0 ? "reverse" : ""}`}
						key={index}>
						<div className="about-text">
							<p>{section.text}</p>
						</div>
						<div className="about-image elementor-align-center">
							<img src={section.imgSrc} alt={section.imgAlt} />
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default About;
