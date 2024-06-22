import React, { useEffect } from "react";

const WeatherWidget = () => {
	useEffect(() => {
		const script = document.createElement("script");
		script.id = "weatherwidget-io-js";
		script.src = "https://weatherwidget.io/js/widget.min.js";
		script.async = true;
		document.body.appendChild(script);

		return () => {
			// Clean up by removing the script
			document.body.removeChild(script);
		};
	}, []);

	return (
		<div
			style={{ display: "flex", justifyContent: "center", padding: "20px 0" }}>
			<a
				className="weatherwidget-io"
				href="https://forecast7.com/en/40d71n74d01/new-york/?unit=us"
				data-label_1="NEW YORK CITY"
				data-label_2="WEATHER"
				data-icons="Climacons Animated"
				style={{
					display: "block",
					width: "100%",
					// maxWidth: "100%",
					height: "114px",
					padding: "0px",
					overflow: "hidden",
					textAlign: "left",
					textIndent: "-299rem",
				}}
				data-theme="dark">
				NEW YORK WEATHER
				<iframe
					id="weatherwidget-io-0"
					className="weatherwidget-io-frame"
					title="Weather Widget"
					scrolling="no"
					frameBorder="0"
					width="100%"
					src="https://weatherwidget.io/w/"
					style={{
						display: "block",
						position: "absolute",
						top: "0px",
						height: "114px",
					}}></iframe>
			</a>
		</div>
	);
};

export default WeatherWidget;
