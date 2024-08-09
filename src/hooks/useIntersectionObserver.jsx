// import { useEffect, useRef } from "react";

// const useIntersectionObserver = (options) => {
// const elementsRef = useRef([]);

// useEffect(() => {
// 	const observer = new IntersectionObserver((entries, observerInstance) => {
// 		console.log("Observer callback triggered");
// 		entries.forEach((entry) => {
// 			if (entry.isIntersecting) {
// 				console.log("Element in view:", entry.target);
// 				entry.target.classList.add("in-view");
// 				observerInstance.unobserve(entry.target); // Stop observing once in view
// 			}
// 		});
// 	}, options);

// 	elementsRef.current.forEach((element) => {
// 		if (element) observer.observe(element);
// 		console.log("Observing:", element);
// 	});

// 	return () => {
// 		elementsRef.current.forEach((element) => {
// 			if (element) observer.unobserve(element);
// 		});
// 	};
// }, [options]);

// return elementsRef;

// useEffect(() => {
// 	const observer = new IntersectionObserver((entries) => {
// 		console.log("Observer callback triggered");
// 		entries.forEach((entry) => {
// 			if (entry.isIntersecting) {
// 				console.log("Element in view:", entry.target);
// 				entry.target.classList.add("in-view");
// 				observer.unobserve(entry.target);
// 			}
// 		});
// 	}, options);

// 	// Check if elements are available before observing
// 	if (elementsRef.current.length > 0) {
// 		elementsRef.current.forEach((element) => {
// 			if (element) {
// 				observer.observe(element);
// 				console.log("Observing:", element);
// 			}
// 		});
// 	} else {
// 		console.warn("No elements found to observe.");
// 	}

// 	return () => {
// 		elementsRef.current.forEach((element) => {
// 			if (element) observer.unobserve(element);
// 		});
// 	};
// }, [elementsRef.current]); // Dependency on elementsRef.current
// };

// export default useIntersectionObserver;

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
					console.log("Observing:", element);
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
