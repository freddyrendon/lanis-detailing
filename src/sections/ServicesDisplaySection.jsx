import React from "react";
import { services } from "data/util";
import "./ServicesDisplaySection.css";
import ItemButton from "components/shared-components/ItemButton";
import withIntersectionObserver from "hooks/withIntersectionObserver";

const ServicesDisplaySection = ({ limit }) => {
	const displayedServices = limit ? services.slice(0, limit) : services;
	const sizeClass = limit ? "home-page-size" : "service-page-size";

	return (
		<div className="service-section-cards section-wrapper">
			{displayedServices.map((item, i) => (
				<div
					className={`service-section-card-container ${item.border} animated ${item.animationName} ${sizeClass}`}
					key={i}>
					<figure className="service-card-icon-container">
						{" "}
						<img loading="lazy" decoding="async" src={item.icon} alt="" />
					</figure>
					<div className="service-card-content">
						<h3 className="service-card-title">{item.title} </h3>{" "}
						<p className="service-card-description">{item.text} </p>{" "}
						{!limit && (
							<>
								{" "}
								<p className="card-price">${item.price.toFixed(2)}</p>

								<ItemButton
									item={item}
									regClass={"blue-button card-button"}
									inCartClass={"inCart-blue-button card-button"}
								/>
							</>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export default withIntersectionObserver(ServicesDisplaySection);
