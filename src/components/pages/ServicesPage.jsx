import React, { useState } from "react";
import { Helmet } from "react-helmet";
import ServiceContent from "../sections/ServiceContent";
import AddOnContent from "../sections/AddOnContent";
import PackageContent from "../sections/PackageContent";
import "../../css/ServicePage.css";

const ServicesPage = () => {
	const [activeTab, setActiveTab] = useState("packages");

	const renderContent = () => {
		switch (activeTab) {
			case "packages":
				return <PackageContent />;
			case "services":
				return <ServiceContent />;
			case "addons":
				return <AddOnContent />;
			default:
				return null;
		}
	};

	return (
		<div>
			<Helmet>
				<title>Services | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Explore our range of services to meet your needs."
				/>
			</Helmet>
			<div className="tabs-container">
				<h2 className="main-page-title">Services</h2>
				<div className="tabs">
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
				<div className="tab-content">{renderContent()}</div>
			</div>

			{/* <div className="services-container">
				<h2 className="main-heading">Services</h2>
					<Tabs />
				<div className="services-list">
					{services.map((service) => (
						<div key={service.id} className="service-card">
							<h2>{service.name}</h2>
							<p>${service.price.toFixed(2)}</p>
							<button onClick={() => addItemToCart(service)}>
								Add to Cart
							</button>
						</div>
					))}
				</div>
			</div> */}
		</div>
	);
};

export default ServicesPage;
