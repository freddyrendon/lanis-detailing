import { useLayoutEffect, useRef } from "react";

const useIntersectionObserver = (options) => {
	const elementsRef = useRef([]);

	useLayoutEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("in-view");
					observer.unobserve(entry.target);
				}
			});
		}, options);

		const observeElements = () => {
			const animatedElements = document.querySelectorAll(".animated");
			if (animatedElements.length > 0) {
				elementsRef.current = Array.from(animatedElements);
				elementsRef.current.forEach((element) => {
					if (element) observer.observe(element);
					// console.log("Observing:", element);
				});
			} else {
				console.warn("No elements found to observe.");
			}
		};

		// Initial observation
		observeElements();

		// Recheck after a brief delay
		const timer = setTimeout(observeElements, 200);

		return () => {
			clearTimeout(timer);
			elementsRef.current.forEach((element) => {
				if (element) observer.unobserve(element);
			});
		};
	}, [options]);

	return elementsRef;
};

export default useIntersectionObserver;
