import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import PackagesDisplaySection from "sections/PackagesDisplaySection";
import ServicesDisplaySection from "sections/ServicesDisplaySection";
import ServiceAddOnsTab from "./ServiceAddOnsTab";

import "./ServicePage.css";
import { useLocation } from "react-router-dom";
import BackgroundImageComponent from "components/shared-components/BackgroundImageComponent";

const ServicesPage = () => {
	const location = useLocation();
	const [activeTab, setActiveTab] = useState("packages");

	const renderContent = () => {
		switch (activeTab) {
			case "packages":
				return <PackagesDisplaySection />;
			case "services":
				return <ServicesDisplaySection />;
			case "addons":
				return <ServiceAddOnsTab />;
			default:
				return null;
		}
	};

	useEffect(() => {
		if (location.state?.homeActiveTab) {
			setActiveTab(location.state.homeActiveTab);
		}
	}, [location.state?.homeActiveTab]);

	return (
		<BackgroundImageComponent
			imageUrl={"/images/slider1.jpg"}
			sectionTitle={"Services"}>
			<Helmet>
				<title>Services | Lani&apos;s Auto Detailing</title>
				<meta
					name="description"
					content="Explore our range of services to meet your needs."
				/>
			</Helmet>

			{/* <h2 className="main-page-title"></h2> */}
			<div className="tabs ">
				<div
					className={`tab ${activeTab === "packages" ? "active" : ""}`}
					onClick={() => setActiveTab("packages")}>
					Packages
				</div>
				<div
					className={`tab ${activeTab === "services" ? "active" : ""}`}
					onClick={() => setActiveTab("services")}>
					Services
				</div>
				<div
					className={`tab ${activeTab === "addons" ? "active" : ""}`}
					onClick={() => setActiveTab("addons")}>
					Add-ons
				</div>
			</div>

			<div className="tab-content center-section">{renderContent()}</div>
		</BackgroundImageComponent>
		// <div>

		// </div>
	);
};

export default ServicesPage;
