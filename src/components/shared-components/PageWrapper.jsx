import React from "react";

const PageWrapper = ({ children, wrapper, container }) => {
	return (
		<div className={`section-container ${container}`}>
			<div className={`section-wrapper ${wrapper}`}>{children}</div>
		</div>
	);
};

export default PageWrapper;
