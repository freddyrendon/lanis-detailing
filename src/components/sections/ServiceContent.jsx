import React from "react";
import { useCart } from "../cart/CartContext";
import "../../css/servicecontent.css";
import services from "../data/servicesContent.json";

const ServiceContent = () => {
	const { addItemToCart } = useCart();
	return (
		<div className="cards-container service-container">
			{services.map((item) => (
				<div className="card service-card" key={item.id}>
					<div className="card-header">
						<img
							loading="lazy"
							decoding="async"
							width="96"
							height="96"
							src={item.icon}
							className="service-icon"
							alt=""
						/>
						<p className="card-title service-title">{item.title}</p>
					</div>
					<div className="card-text service-text">
						<p className="service-desc">{item.text}</p>
						<p className="card-price">${item.price.toFixed(2)}</p>
						<button className="card-button" onClick={() => addItemToCart(item)}>
							Book Now
						</button>
					</div>
				</div>
			))}
		</div>
	);
};

export default ServiceContent;
