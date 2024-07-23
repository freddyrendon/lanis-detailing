import React from "react";
import Topbar from "../sections/Topbar";

import AboutUs from "../sections/AboutUs";
import Services from "../sections/Services";
import Pricing from "../sections/Pricing";
import StandOut from "../sections/StandOut";
import Navbar from "../sections/Navbar";
import Footer from "../sections/Footer";

const Home = () => {
	return (
		<div
			data-elementor-type="wp-post"
			data-elementor-id="268"
			className="elementor elementor-268"
			data-elementor-post-type="envato_tk_templates">
			<div
				className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
				data-id="24ff5d5"
				data-element_type="container"
				data-settings='{"background_background":"classic","content_width":"boxed"}'
				data-core-v316-plus="true">
				<Navbar />
				<Topbar />
				<AboutUs />
				<Services />
				<Pricing />
				<StandOut />
				<Footer />
			</div>
		</div>
	);
};

export default Home;
