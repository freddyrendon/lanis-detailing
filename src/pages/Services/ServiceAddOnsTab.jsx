import React from "react";
import { addOns } from "data/util";
import { useCart } from "context/CartContext";
import "./ServiceAddOnsTab.css";
import { motion } from "framer-motion";
import ItemButton from "components/shared-components/ItemButton";

const ServiceAddOnsTab = () => {
	return (
		<div className="addon-cards-container section-wrapper">
			{addOns.map((item, idx) => (
				<motion.div
					initial={{ opacity: 0, translateY: "20px" }}
					whileInView={{ opacity: 1, translateY: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.4 + (idx % 4) * 0.2, duration: 0.4 }}
					className="card addon-card"
					key={idx}>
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
						<ItemButton
							item={item}
							regClass={"blue-button card-button"}
							inCartClass={"inCart-blue-button card-button"}
						/>
					</div>
				</motion.div>
			))}
		</div>
	);
};

export default ServiceAddOnsTab;
