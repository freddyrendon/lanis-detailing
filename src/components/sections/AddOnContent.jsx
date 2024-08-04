import React from "react";
import addOns from "../data/servicesAddOn.json";
import "../../css/addOns.css";

const AddOnContent = () => {
	return (
		<div className="addoncards-container">
			{addOns.map((item, idx) => (
				<div className="addon-container" key={idx}>
					<div className="addon-icon-container">
						<img
							loading="lazy"
							decoding="async"
							src={item.icon}
							className="addon-icon"
							alt=""
						/>
						<p className="addon-title">{item.title}</p>
					</div>
					<div className="addon-text">
						<p>{item.text}</p>
						<p className="addon-price">${item.price.toFixed(2)}</p>
						<button
							className="addon-button"
							onClick={() => addItemToCart(item)}>
							Book Now
						</button>
					</div>
				</div>
			))}
		</div>
	);
};

export default AddOnContent;
