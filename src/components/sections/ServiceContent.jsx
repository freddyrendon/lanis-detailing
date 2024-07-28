import React from "react";
import { useCart } from "../cart/CartContext";
import "../../css/servicecontent.css";
import services from "../data/servicesContent.json";

const ServiceContent = () => {
	const { addItemToCart } = useCart();
	return (
		<div className="cards-container">
			{services.map((item) => (
				<div
					data-settings='{"animation":"fadeInRight","animation_delay":1000}'
					className={`card-outer ${item.outerClass}`}
					key={item.id}>
					<div className="card-inner">
						<figure className="card-icon-container">
							<img
								loading="lazy"
								decoding="async"
								width="96"
								height="96"
								src={item.icon}
								className="card-icon"
								alt=""
							/>
						</figure>
						<div className="card-text">
							<h4 className="card-title">{item.title}</h4>
							<p className="card-description">{item.text}</p>
						</div>
						<div className="card-price">
							<p>${item.price.toFixed(2)}</p>
							<button
								className="card-button"
								onClick={() => addItemToCart(item)}>
								Add To Cart
							</button>
						</div>
					</div>
				</div>
			))}
		</div>
	);
};

export default ServiceContent;
