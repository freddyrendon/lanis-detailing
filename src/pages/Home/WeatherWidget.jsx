import React, { useEffect } from "react";

const WeatherWidget = () => {
	useEffect(() => {
		const script = document.createElement("script");
		script.id = "weatherwidget-io-js";
		script.src = "https://weatherwidget.io/js/widget.min.js";
		script.async = true;
		document.body.appendChild(script);

		return () => {
			document.body.removeChild(script);
		};
	}, []);

	const containerStyle = {
		padding: "10px 0",
		textAlign: "center",
		minHeight: "130px",
	};

	return (
		<div className="weather-widget-container" style={containerStyle}>
			<a
				className="weatherwidget-io"
				href="https://forecast7.com/en/40d71n74d01/new-york/?unit=us"
				data-label_1="NEW YORK CITY"
				data-label_2="WEATHER"
				data-icons="Climacons Animated"
				data-theme="dark"
				style={{
					display: "block",
					width: "100%",
					height: "114px",
					textIndent: "-299rem",
				}}>
				NEW YORK WEATHER
				<iframe
					id="weatherwidget-io-0"
					className="weatherwidget-io-frame"
					title="Weather Widget"
					scrolling="no"
					frameBorder="0"
					width="100%"
					style={{
						display: "block",
						height: "114px",
						border: "none",
					}}></iframe>
			</a>
		</div>
	);
};

export default WeatherWidget;
