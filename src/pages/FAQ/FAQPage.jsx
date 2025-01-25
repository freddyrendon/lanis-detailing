//
import React from "react";
import { Helmet } from "react-helmet";
import { faqs } from "data/util";
import { Link } from "react-router-dom";
import "./FAQPage.css";
import PageWrapper from "components/shared-components/PageWrapper";
import BackgroundImageComponent from "components/shared-components/BackgroundImageComponent";

const FAQPage = () => {
	// Toggle checkbox state
	const handleIconClick = (event) => {
		// Prevent the event from propagating
		event.stopPropagation();
		console.log(event);
		// Find the checkbox using the custom data attribute
		const checkboxId = event.currentTarget.getAttribute("data-target");
		const checkbox = document.getElementById(checkboxId);

		if (checkbox) {
			checkbox.checked = !checkbox.checked; // Toggle checkbox state
		}
	};

	return (
		<BackgroundImageComponent
			imageUrl={"/images/DetialingBlogPost.jpg"}
			sectionTitle={"FAQs"}>
			<PageWrapper wrapper={"column-section-container"}>
				<Helmet>
					<title>FAQ | Lani's Auto Detailing</title>
					<meta
						name="description"
						content="Find answers to common questions about our auto detailing services."
					/>
				</Helmet>
				{/* <h2 className="main-page-title"></h2> */}
				<h3 className="faq-header">
					Below you'll find answers to the most common questions you may have on
					our services. If you still can't fint the answer you're looking for,
					just <Link to="/contact">Contact us!</Link>
				</h3>
				<ul className="m-d expand-list faq-item">
					{faqs.map((item, idx) => (
						<li key={idx}>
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
			</PageWrapper>
		</BackgroundImageComponent>
	);
};
export default FAQPage;
