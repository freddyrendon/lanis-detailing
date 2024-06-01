import React, { useEffect } from "react";
import Topbar from "../sections/Topbar";
import WeatherWidget from "../sections/WeatherWidget";
import AboutUs from "../sections/AboutUs";
import "/src/css/elementor-post-268.css";
// import "/src/css/frontend-lite.min.css";
// import "/src/css/elementor-post-3.css";
// import "/src/css/animate.css";

const Home = () => {
	// useEffect(() => {
	// 	const themesflatAnimation = () => {
	// 		const themesflat_animation_fadeup = (container, item) => {
	// 			window.addEventListener("scroll", () => {
	// 				const windowBottom =
	// 					(window.scrollY || window.pageYOffSet) + window.innerHeight;
	// 				document.querySelectorAll(container).forEach((element) => {
	// 					const objectBottom = element.offsetTop + element.offsetHeight * 0.1;
	// 					if (objectBottom < windowBottom) {
	// 						const seat = element.querySelectorAll(item);
	// 						for (let i = 0; i < seat.length; i++) {
	// 							(function (index) {
	// 								setTimeout(() => {
	// 									seat[index].classList.add("tfanimated");
	// 								}, 200 * index);
	// 							})(i);
	// 						}
	// 					}
	// 				});
	// 			});
	// 		};

	// 		const themesflat_animation_classes_fadeup = () => {
	// 			themesflat_animation_fadeup(
	// 				".wrap-blog-article.blog-list .item",
	// 				"article"
	// 			);
	// 			themesflat_animation_fadeup(".wrap-blog-article.blog-gird", ".item");
	// 			themesflat_animation_fadeup(".tf-posts", ".item");
	// 			themesflat_animation_fadeup(
	// 				".tf-animated-column-elementor",
	// 				".elementor-column"
	// 			);
	// 			themesflat_animation_fadeup(
	// 				".tf-animated-item",
	// 				".elementor-widget-container"
	// 			);
	// 		};

	// 		const themesflat_animation_mousemove = (container, element) => {
	// 			document.querySelector(container).addEventListener("mousemove", (e) => {
	// 				const amountMovedX = (e.pageX * 1) / 50;
	// 				const amountMovedY = (e.pageY * 0.1) / 20;
	// 				document
	// 					.querySelector(container)
	// 					.querySelector(
	// 						element
	// 					).style.transform = `translate(${amountMovedX}px, ${amountMovedY}px)`;
	// 			});
	// 		};

	// 		themesflat_animation_classes_fadeup();
	// 		themesflat_animation_mousemove("body", ".animation-mouse");
	// 	};

	// 	themesflatAnimation();
	// }, []);

	return (
		<div
			data-elementor-type="wp-post"
			data-elementor-id="268"
			className="elementor elementor-268"
			data-elementor-post-type="envato_tk_templates">
			<div
				className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
				data-id="24ff5d5"
				data-element_type="container"
				data-settings='{"background_background":"classic","content_width":"boxed"}'
				data-core-v316-plus="true">
				<Topbar />
				<WeatherWidget />
				<AboutUs />
			</div>
		</div>
	);
};

export default Home;
