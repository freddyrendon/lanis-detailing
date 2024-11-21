import React from "react";
import { useNavigate } from "react-router-dom";
import withIntersectionObserver from "hooks/withIntersectionObserver";
import "./HomeServicesSection.css";
import ServicesDisplaySection from "sections/ServicesDisplaySection";

const HomeServicesSection = () => {
	const navigate = useNavigate();
	return (
		<div className="service-section-container">
			<div>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 1000 100"
					preserveAspectRatio="none">
					<path
						className="elementor-shape-fill"
						d="M1000,4.3V0H0v4.3C0.9,23.1,126.7,99.2,500,100S1000,22.7,1000,4.3z"></path>
				</svg>
			</div>

			<div className="column-section-container">
				<h2 className="home-page-header">
					Our Comprehensive <br />
					Services{" "}
				</h2>{" "}
				<ServicesDisplaySection limit={4} />
				<div className="topbar-button-container animated fadeInUp">
					<button
						className="home-button blue-button animated fadeInUp"
						onClick={() =>
							navigate("/services", {
								state: { homeActiveTab: "services" },
							})
						}>
						More services
					</button>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(HomeServicesSection);
