import React from "react";
import addOns from "../data/addons.json";
import "../../css/addOns.css";

const AddOnContent = () => {
	return (
		<div className="cards-container service-container">
			{addOns.map((item, idx) => (
				<div className="card addon-card" key={idx}>
					<div className="card-header">
						<img
							loading="lazy"
							decoding="async"
							src={item.icon}
							className="addon-icon"
							alt=""
						/>
						<p className="card-title addon-title">{item.title}</p>
					</div>
					<div className="card-text addon-text">
						<p className="addon-desc">{item.text}</p>
						<p className="card-price">${item.price.toFixed(2)}</p>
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
