import React from "react";
import withIntersectionObserver from "hooks/withIntersectionObserver";

import "./StandOutSection.css";
import StandOutDisplaySection from "sections/StandOutDisplaySection";

const StandOutSection = () => {
	return (
		<div className="section-container standout-section-container">
			<div className="section-wrapper column-section-container">
				<div className="standout-header">
					<h2 className="home-page-header animated fadeInUp">
						Why We Stand Out?{" "}
					</h2>
					<h2 className="section-title animated fadeInUp">
						More Than a Decade of Excellence in Car Care{" "}
					</h2>{" "}
				</div>

				<StandOutDisplaySection />
				{/* <div className="standout-gallery center-section">
					<div className="standout-left-image-container animated fadeInLeft">
						<img
							loading="lazy"
							decoding="async"
							width="477"
							height="337"
							src="/images/About-Us-foto1.png"
							className="attachment-large size-large wp-image-154"
							alt=""
							srcSet="
								/images/About-Us-foto1.png         477w,
								/images/About-Us-foto1.png 300w
							"
							sizes="(max-width: 477px) 100vw, 477px"
						/>
					</div>

					<div className="standout-center-image-container animated zoomIn">
						<img
							loading="lazy"
							decoding="async"
							width="200"
							height="200"
							src="/images/slider1.jpg"
							className="attachment-large size-large wp-image-153"
							alt=""
							srcSet="
								/images/slider1.jpg         200w,
								/images/slider1.jpg 150w
							"
							sizes="(max-width: 200px) 100vw, 200px"
						/>
					</div> */}

					{/* <div className="standout-right-image-container animated fadeInRight">
						<img
							loading="lazy"
							decoding="async"
							width="597"
							height="421"
							src="/images/car-detailing.png"
							className="attachment-large size-large wp-image-155"
							alt=""
							srcSet="
								/images/car-detailing.png        597w,
								/images/car-detailing.png 300w
							"
							sizes="(max-width: 597px) 100vw, 597px"
						/>
					</div> */}
				{/* </div> */}
			</div>
		</div>
	);
};

export default withIntersectionObserver(StandOutSection);
