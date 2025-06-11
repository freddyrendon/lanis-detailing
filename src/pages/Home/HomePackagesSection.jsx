import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import "./HomePackagesSection.css";
import PackagesDisplaySection from "sections/PackagesDisplaySection";
import BackgroundImageComponent from "components/shared-components/BackgroundImageComponent";

const HomePackagesSection = () => {
	return (
		<BackgroundImageComponent imageUrl={"/images/Bg-1.png"} fill={"#1a1a1a"}>
			<div className="column-section-container">
				<div className="section-wrapper just-between-items-center">
					<h2 className="home-page-header animated fadeInLeft">
						Pricing Plan{" "}
					</h2>

					<div className="custom-plan-section  just-between-items-center animated fadeInRight">
						<h2 className="custom-plan-title">Custom plan? </h2>
						<div className="custom-phone-number">
							<span className="custom-phone-icon">
								<FontAwesomeIcon icon={faPhone} aria-hidden="true" />
							</span>
							<span className="custom-phone-number">(347) 458-6459</span>
						</div>
					</div>
				</div>
				<PackagesDisplaySection />
			</div>
		</BackgroundImageComponent>
	);
};

export default HomePackagesSection;
