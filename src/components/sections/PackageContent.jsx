// import React from "react";
// import { useCart } from "../cart/CartContext";
// import packages from "../data/packages.json";
// import "../../css/packagescontent.css";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faCheck } from "@fortawesome/free-solid-svg-icons";
// // import Wave from "./Wave";

// const PackageContent = () => {
// 	const { addItemToCart } = useCart();
// 	return (
// 		<div className="pkg-cards-container cards-container">
// 			{packages.map((item, idx) => (
// 				<div className="card pkg-card" key={idx}>
// 					<div className="pkg-card-header">
// 						<img
// 							loading="lazy"
// 							decoding="async"
// 							width="96"
// 							height="96"
// 							src={item.icon}
// 							className="pkg-icon"
// 							alt=""
// 						/>
// 					</div>
// 					<div className="card-text service-text">
// 						<p className="card-title service-title">{item.title}</p>
// 						<p className="service-desc">{item.text}</p>
// 						<ul className="elementor-icon-list-items">
// 							{item.services.map((service, idx) => (
// 								<li key={idx} className="elementor-icon-list-item">
// 									<span className="elementor-icon-list-icon">
// 										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
// 									</span>
// 									<span className="elementor-icon-list-text">{service}</span>
// 								</li>
// 							))}
// 						</ul>
// 						<p className="card-price">${item.price.toFixed(2)}</p>
// 						<button className="card-button" onClick={() => addItemToCart(item)}>
// 							Book Now
// 						</button>
// 					</div>
// 				</div>
// 			))}
// 		</div>
// 	);
// };

// export default PackageContent;

import React from "react";
import { useCart } from "../cart/CartContext";
import packages from "../data/packages.json";
import "../../css/packagescontent.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const PackageContent = () => {
	const { addItemToCart } = useCart();
	return (
		<div className="pkg-cards-container cards-container">
			{packages.map((item, idx) => (
				<div className={`card pkg-card ${item.position}`} key={idx}>
					<div className="pkg-card-header">
						<div className="icon-background">
							<img
								loading="lazy"
								decoding="async"
								width="96"
								height="96"
								src={item.icon}
								className="pkg-icon"
								alt=""
							/>
						</div>
					</div>
					<div className="card-text service-text">
						<p className="card-title pkg-title">{item.title}</p>
						<p className="pkg-desc">{item.text}</p>
						<ul className="pkg-list">
							{item.services.map((service, idx) => (
								<li key={idx} className="pkg-list-item">
									<FontAwesomeIcon
										icon={faCheck}
										aria-hidden="true"
										className="pkg-list-icon"
									/>
									<span>{service}</span>
								</li>
							))}
						</ul>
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

export default PackageContent;
