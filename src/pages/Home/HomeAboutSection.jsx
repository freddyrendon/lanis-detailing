import React from "react";
import { Link } from "react-router-dom";
import withIntersectionObserver from "hooks/withIntersectionObserver";

import "./HomeAboutSection.css";
import PageWrapper from "components/shared-components/PageWrapper";
import AboutUsGallery from "sections/AboutUsGallery";

const HomeAboutSection = () => {
	return (
		<PageWrapper container={"home-about-content"} wrapper={"center-section"}>
			<AboutUsGallery />
			<div className="section-paragraph">
				<h2 className="section-title animated fadeInRight home-about-title">
					About us{" "}
				</h2>
				<h2 className="home-page-header animated fadeInRight">
					More than Just a Car Wash{" "}
				</h2>{" "}
				<div className="animated fadeInRight">
					<p>
						At Lani's, we're not just in the business of auto detailing - we're
						in the business of passion. Our team of dedicated car enthusiasts
						brings together years of experience and a shared love for all things
						automotive. From classic cars to modern marvels, we treat every
						vehicle with the care and attention it deserves, delivering results
						that speak for themselves.{" "}
					</p>{" "}
				</div>
				<div className="topbar-button-container animated fadeInUp">
					<Link to="/about">
						<button className="home-button blue-button">Learn more</button>
					</Link>
				</div>
			</div>
		</PageWrapper>
	);
};

export default withIntersectionObserver(HomeAboutSection);
