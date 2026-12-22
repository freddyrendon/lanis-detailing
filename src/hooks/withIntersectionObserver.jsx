import { useEffect } from "react";
import useIntersectionObserver from "./useIntersectionObserver";

const withIntersectionObserver = (WrappedComponent) => {
	const WithIntersectionObserver = (props) => {
		const elementsRef = useIntersectionObserver({
			root: null,
			rootMargin: "0px",
			threshold: 0.1,
		});

		useEffect(() => {
			const animatedElements = document.querySelectorAll(".animated");
			if (animatedElements.length > 0) {
				elementsRef.current = Array.from(animatedElements); // Set elementsRef.current safely
			}
		}, [elementsRef]);

		return <WrappedComponent {...props} elementsRef={elementsRef} />;
	};

	WithIntersectionObserver.displayName = `withIntersectionObserver(${
		WrappedComponent.displayName || WrappedComponent.name || "Component"
	})`;

	return WithIntersectionObserver;
};

export default withIntersectionObserver;
