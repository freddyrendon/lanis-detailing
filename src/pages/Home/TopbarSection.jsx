import React from "react";
import { Link } from "react-router-dom";
import withIntersectionObserver from "hooks/withIntersectionObserver";
import "./TopbarSection.css";

const TopbarSection = () => {
	return (
		<div className="section-container">
			<div className="section-wrapper topbar-content just-between-items-center">
				<div className="topbar-image-container animated fadeInLeft">
					<img
						fetchpriority="high"
						decoding="async"
						src="/images/blue-ferrari.svg"
						alt=""
						sizes="(max-width: 800px) 100vw, 800px"
					/>
				</div>

				<div className="section-paragraph animated fadeInRight">
					<p>
						At Lani's, convenience meets luxury as we bring our elite mobile
						detailing services directly to your doorstep in Brooklyn and Queens.
						Experience the finest in automotive care without leaving the comfort
						of your home or office. From comprehensive interior rejuvenation to
						a flawless exterior shine, our expert team ensures every detail is
						perfected. Elevate your ride effortlessly – book your appointment
						today and let Lani transform your vehicle into a masterpiece, right
						where you are.
					</p>
					<div className="topbar-button-container">
						<Link to="/services">
							<button className="home-button blue-button">Book now!</button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(TopbarSection);
