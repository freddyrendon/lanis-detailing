import React, { useEffect } from "react";
import useIntersectionObserver from "./useIntersectionObserver";

const withIntersectionObserver = (WrappedComponent) => {
	return (props) => {
		const elementsRef = useIntersectionObserver({
			root: null,
			rootMargin: "0px",
			threshold: 0.1,
		});

		useEffect(() => {
			const animatedElements = document.querySelectorAll(".animated");
			if (animatedElements.length > 0) {
				elementsRef.current = Array.from(animatedElements); // Set elementsRef.current safely
				console.log("Observed elements:", elementsRef.current);
			} else {
				console.warn("No elements found for observation.");
			}
		}, []);

		return <WrappedComponent {...props} elementsRef={elementsRef} />;
	};
};

export default withIntersectionObserver;
