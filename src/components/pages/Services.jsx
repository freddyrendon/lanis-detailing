import React from "react";
import Navbar from "../sections/Navbar"
import Footer from "../sections/Footer"

const Services = () => {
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
				<div>
					<h1>This is the Service Page</h1>
				</div>
				<Footer />
			</div>
		</div>
	);
};

export default Services;
