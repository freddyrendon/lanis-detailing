import React from "react";

const BackgroundImageComponent = ({
	children,
	imageUrl,
	sectionTitle,
	fill,
}) => {
	return (
		<>
			{sectionTitle && (
				<h2 className="main-page-title" style={{ margin: 0 }}>
					{sectionTitle}
				</h2>
			)}
			<div
				style={{
					backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0)), url(${imageUrl})`,
				}}
				className="large-img-background">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 1000 100"
					preserveAspectRatio="none"
					fill={fill || "#000"}>
					<path
						className=""
						d="M1000,4.3V0H0v4.3C0.9,23.1,126.7,99.2,500,100S1000,22.7,1000,4.3z"></path>
				</svg>

				{children}
			</div>
		</>
	);
};

export default BackgroundImageComponent;
