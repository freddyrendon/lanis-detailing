import React from "react";
import { Helmet } from "react-helmet";
import TopbarSection from "./TopbarSection";
import HomeAboutSection from "./HomeAboutSection";
import HomeServicesSection from "./HomeServicesSection";
import HomePackagesSection from "./HomePackagesSection";
import StandOutSection from "./StandOutSection";
import WeatherWidget from "./WeatherWidget";
import InstagramFeed from "./InstagramWidget";

const Home = () => {
	return (
		<div>
			<Helmet>
				<title>Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Welcome to the home page of our website. Discover more about us and our services."
				/>
				<meta
					name="keywords"
					content="home, services, about us, pricing, stand out"
				/>
			</Helmet>
			<div className="home-page">
				<TopbarSection />
				<WeatherWidget />
				<HomeAboutSection />
				<HomeServicesSection />
				<HomePackagesSection />
				<StandOutSection />
				<InstagramFeed />
			</div>
		</div>
	);
};

export default Home;
