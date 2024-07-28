import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useCart } from "../cart/CartContext";
import "../../css/ServicePage.css";
import Tabs from "../sections/Tabs";
import ServiceContent from "../sections/ServiceContent";
// import "/src/css/Tabs.css";

const ServicesPage = () => {
	// const { addItemToCart } = useCart();
	// const services = [
	// 	{ id: 1, name: "Service 1", price: 29.99 },
	// 	{ id: 2, name: "Service 2", price: 39.99 },
	// 	{ id: 3, name: "Service 3", price: 49.99 },
	// 	{ id: 4, name: "Service 4", price: 59.99 },
	// 	{ id: 5, name: "Service 5", price: 69.99 },
	// 	{ id: 6, name: "Service 6", price: 79.99 },
	// ];
	const [activeTab, setActiveTab] = useState("packages");

	const renderContent = () => {
		switch (activeTab) {
			case "packages":
				return <div>Packages Content</div>;
			case "services":
				return <ServiceContent />;
			case "addons":
				return <div>Add-ons Content</div>;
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
				<h2 className="main-heading">Services</h2>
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
