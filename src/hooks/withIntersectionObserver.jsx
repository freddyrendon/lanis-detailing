// withIntersectionObserver.js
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
			elementsRef.current = Array.from(animatedElements);
		}, []);

		return <WrappedComponent {...props} elementsRef={elementsRef} />;
	};
};

// const withIntersectionObserver = (WrappedComponent) => {
// 	return (props) => {
// 		const elementsRef = useIntersectionObserver({
// 			root: null,
// 			rootMargin: "0px",
// 			threshold: 0.1,
// 		});

// 		useEffect(() => {
// 			// Parse animation delays from data-settings and apply Intersection Observer
// 			const animatedElements = document.querySelectorAll(".animated");
// 			elementsRef.current = Array.from(animatedElements);

// 			elementsRef.current.forEach((element) => {
// 				const animationDelay = element.dataset.settings
// 					? JSON.parse(element.dataset.settings).animationDelay
// 					: 0;
// 				element.style.transitionDelay = `${animationDelay}ms`; // Apply animation delay via style
// 			});
// 		}, []);

// 		return <WrappedComponent {...props} elementsRef={elementsRef} />;
// 	};
// };

export default withIntersectionObserver;
