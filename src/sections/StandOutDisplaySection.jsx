import React from "react";
import { standouts } from "data/util";
import "./StandOutDisplaySection.css";

const StandOutDisplaySection = () => {
	return (
		<div className="standout-card-container center-section">
			{standouts.map((item, idx) => (
				<div
					key={idx}
					className={`standout-card animated zoomIn ${item.position}`}>
					<figure>
						<img src={item.icon} alt="" />
					</figure>
					<div className="standout-card-description">
						<h2>{item.title}</h2>
						<p>{item.text}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export default StandOutDisplaySection;
