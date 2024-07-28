//
import React from "react";
import { Helmet } from "react-helmet";
import faq from "../data/faq.json";
// import "../../css/FAQPage.css";
import "../../css/faq.css";

const FAQ = () => {
	// Toggle checkbox state
	const handleIconClick = (event) => {
		// Prevent the event from propagating
		event.stopPropagation();

		// Find the checkbox using the custom data attribute
		const checkboxId = event.currentTarget.getAttribute("data-target");
		const checkbox = document.getElementById(checkboxId);

		if (checkbox) {
			checkbox.checked = !checkbox.checked; // Toggle checkbox state
		}
	};

	return (
		<div
			data-elementor-type="wp-post"
			data-elementor-id="268"
			className="elementor elementor-268"
			data-elementor-post-type="envato_tk_templates">
			<Helmet>
				<title>FAQ | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Find answers to common questions about our auto detailing services."
				/>
			</Helmet>
			<div
				className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
				data-id="24ff5d5"
				data-element_type="container"
				data-settings='{"background_background":"classic","content_width":"boxed"}'
				data-core-v316-plus="true">
				<div className="faq-container">
					<h2 className="main-page-title">FAQs</h2>
					<ul className="m-d expand-list faq-item">
						{faq.map((item, idx) => (
							<li data-md-content="500" key={idx}>
								<input type="checkbox" id={`tab${idx}`} className="tab" />
								<label htmlFor={`tab${idx}`} className="faq-question">
									{item.question}
								</label>
								<span
									className="open-close-icon"
									onClick={handleIconClick}
									data-target={`tab${idx}`} // Custom data attribute to reference checkbox
								>
									<i className="fas fa-plus"></i>
									<i className="fas fa-minus"></i>
								</span>
								<div className="faq-answer">
									<p>{item.answer}</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export default FAQ;
