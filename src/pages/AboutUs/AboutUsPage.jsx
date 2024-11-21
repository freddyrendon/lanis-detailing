import React from "react";
import { Helmet } from "react-helmet";
import "./AboutUsPage.css";
import PageWrapper from "components/shared-components/PageWrapper";
import withIntersectionObserver from "hooks/withIntersectionObserver";
import AboutUsGallery from "sections/AboutUsGallery";
import BackgroundImageComponent from "components/shared-components/BackgroundImageComponent";
import StandOutDisplaySection from "sections/StandOutDisplaySection";
const AboutUsPage = () => {
	return (
		<BackgroundImageComponent
			imageUrl={"/images/Bg-1.png"}
			sectionTitle={"About Us"}>
			<Helmet>
				<title>About Us | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Learn more about Lani Auto Detailing, our mission, and our team."
				/>
			</Helmet>
			<div className="about-us-top column-section-container">
				<div className="column-section-container ">
					<h2 className="home-about-title animated fadeInLeft">Our Story</h2>{" "}
					<p className="our-story-paragraph animated fadeInRight">
						What began as a weekend hobby for our founder in Brooklyn quickly
						grew into a lifelong passion. Starting small, detailing friends’ and
						family’s cars right on the streets of the city, he realized that
						bringing top-notch car care to people’s doors was not only possible
						but also essential for busy New Yorkers. With deep roots in
						Brooklyn, Lani’s Auto Detailing was born to serve our neighbors in
						Brooklyn and Queens with care and pride. Today, we bring that same
						dedication and attention to every service, wherever our clients need
						us.
					</p>
				</div>
				<div className="about-us-card-section">
					<StandOutDisplaySection />
				</div>

				<div></div>
			</div>{" "}
			<PageWrapper
				container={"home-about-content"}
				wrapper={"column-section-container"}>
				<div className="center-section">
					<AboutUsGallery />
					<div className="section-paragraph">
						<h2 className="animated fadeInRight home-about-title">
							Our Mission
						</h2>
						<div className="animated fadeInRight">
							<p className="our-mission-paragraph">
								At Lani’s Auto Detailing, our mission is to protect your car and
								preserve its best look and feel. We believe in making every
								service more than just a routine cleaning—our aim is to give
								each vehicle the care it deserves, as if it were our own. We’re
								committed to providing exceptional results with a level of
								detail that makes each car we service stand out, and we want you
								to feel that same pride in your vehicle every time you drive
								away.
							</p>{" "}
						</div>
					</div>
				</div>
			</PageWrapper>
		</BackgroundImageComponent>
	);
};

export default withIntersectionObserver(AboutUsPage);
