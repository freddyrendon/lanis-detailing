import React from "react";
import "./LoadingSpinner.css";
React;

const LoadingSpinner = () => {
	return (
		<div className="spinner-container">
			<img src="/images/loading.svg" className="spinner animate-spin"></img>
		</div>
	);
};

export default LoadingSpinner;
