import React, { useState } from "react";
import ServiceContent from "../sections/ServiceContent";
import "/src/css/Tabs.css";

const Tabs = () => {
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
		<div className="tabs-container">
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
	);
};

export default Tabs;
