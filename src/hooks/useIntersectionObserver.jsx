// useIntersectionObserver.js
import { useEffect, useRef } from "react";

const useIntersectionObserver = (options) => {
	const elementsRef = useRef([]);

	useEffect(() => {
		const observer = new IntersectionObserver((entries, observerInstance) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("in-view");
					observerInstance.unobserve(entry.target); // Stop observing once in view
				}
			});
		}, options);

		elementsRef.current.forEach((element) => {
			if (element) observer.observe(element);
		});

		return () => {
			elementsRef.current.forEach((element) => {
				if (element) observer.unobserve(element);
			});
		};
	}, [options]);

	return elementsRef;
};

export default useIntersectionObserver;
