import React from "react";
import { Link } from "react-router-dom";
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";
import "/src/css/services.css";
import services from "../data/services.json";

const Services = () => {
	return (
		<div
			className="elementor-element elementor-element-b9221e4 e-flex e-con-boxed e-con e-parent"
			data-id="b9221e4"
			data-element_type="container"
			data-settings='{"background_background":"classic","shape_divider_top":"curve","content_width":"boxed"}'
			data-core-v316-plus="true">
			<div className="e-con-inner">
				<div
					className="elementor-shape elementor-shape-top"
					data-negative="false">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 1000 100"
						preserveAspectRatio="none">
						<path
							className="elementor-shape-fill"
							d="M1000,4.3V0H0v4.3C0.9,23.1,126.7,99.2,500,100S1000,22.7,1000,4.3z"></path>
					</svg>
				</div>

				<div
					className="elementor-element elementor-element-4ba0c90 elementor-widget elementor-widget-heading animated fadeInUp"
					data-id="4ba0c90"
					data-element_type="widget"
					data-widget_type="heading.default"
					data-settings='{"animation":"fadeInUp"}'>
					<div className="elementor-widget-container">
						<h2 className="elementor-heading-title elementor-size-default">
							Our Comprehensive
							<br />
							Services
						</h2>
					</div>
				</div>

				<div
					className="elementor-element elementor-element-71639a9 e-flex e-con-boxed e-con e-child"
					data-id="71639a9"
					data-element_type="container"
					data-settings='{"content_width":"boxed"}'>
					<div className="e-con-inner">
						{services.map((item, i) => (
							<div
								data-settings={item.dataSettings}
								className={`elementor-element elementor-element-${item.outerClass} e-flex e-con-boxed e-con e-child animated ${item.animationName}`}
								key={i}>
								<div className="e-con-inner">
									<div
										className={`elementor-element elementor-element-${item.innerClass} elementor-position-top elementor-widget elementor-widget-image-box`}>
										<div className="elementor-widget-container">
											<div className="elementor-image-box-wrapper">
												<figure className="elementor-image-box-img">
													<img
														loading="lazy"
														decoding="async"
														width="96"
														height="96"
														src={item.icon}
														className="attachment-full size-full wp-image-91"
														alt=""
													/>
												</figure>
												<div className="elementor-image-box-content">
													<h3 className="elementor-image-box-title">
														{item.title}
													</h3>
													<p className="elementor-image-box-description">
														{item.text}
													</p>
												</div>
											</div>
										</div>
									</div>
									<div
										className={`elementor-element elementor-element-${item.linkClass} elementor-widget elementor-widget-heading`}>
										<div className="elementor-widget-container">
											<h2 className="elementor-heading-title elementor-size-default">
												Read more
											</h2>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
				<div
					data-settings='{"animation":"fadeInUp"}'
					className="elementor-element elementor-element-8f637d7 elementor-align-center elementor-widget elementor-widget-button animated fadeInUp"
					data-id="8f637d7"
					data-element_type="widget"
					data-widget_type="button.default">
					<div className="elementor-widget-container">
						<div className="elementor-button-wrapper">
							<Link
								className="elementor-button elementor-button-link elementor-size-sm"
								to="/services">
								<span className="elementor-button-content-wrapper">
									<span className="elementor-button-text">More services</span>
								</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(Services);
