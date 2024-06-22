import React from "react";
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";
import "/src/css/services.css";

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

				{/* <div data-settings='{"animation":"fadeInDown"}'>
					<div
						className="elementor-element elementor-element-711718e elementor-widget elementor-widget-heading animated fadeInDown"
						data-id="711718e"
						data-element_type="widget"
						data-widget_type="heading.default"></div>
				</div> */}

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
						<div
							data-settings='{"animation":"fadeInRight","animation_delay":1000}'
							className="elementor-element elementor-element-81d47b7 e-flex e-con-boxed e-con e-child animated fadeInRight delay-1s"
							data-id="81d47b7"
							data-element_type="container">
							<div className="e-con-inner">
								<div
									className="elementor-element elementor-element-1d68d3d elementor-position-top elementor-widget elementor-widget-image-box"
									data-id="1d68d3d"
									data-element_type="widget"
									data-widget_type="image-box.default">
									<div className="elementor-widget-container">
										<div className="elementor-image-box-wrapper">
											<figure className="elementor-image-box-img">
												<img
													loading="lazy"
													decoding="async"
													width="96"
													height="96"
													src="/images/Icon-3-Our-Service.png"
													className="attachment-full size-full wp-image-91"
													alt=""
												/>
											</figure>
											<div className="elementor-image-box-content">
												<h3 className="elementor-image-box-title">
													Foam Car Wash
												</h3>
												<p className="elementor-image-box-description">
													Pamper your car with a lavish foam wash, leaving it
													gleaming and shielded.
												</p>
											</div>
										</div>
									</div>
								</div>
								<div
									className="elementor-element elementor-element-a1043e7 elementor-widget elementor-widget-heading"
									data-id="a1043e7"
									data-element_type="widget"
									data-widget_type="heading.default">
									<div className="elementor-widget-container">
										<h2 className="elementor-heading-title elementor-size-default">
											Read more
										</h2>
									</div>
								</div>
							</div>
						</div>
						<div
							data-settings='{"animation":"zoomIn"}'
							className="elementor-element elementor-element-396a090 e-flex e-con-boxed e-con e-child animated zoomIn"
							data-id="396a090"
							data-element_type="container">
							<div className="e-con-inner">
								<div
									className="elementor-element elementor-element-b2364a5 elementor-position-top elementor-widget elementor-widget-image-box"
									data-id="b2364a5"
									data-element_type="widget"
									data-widget_type="image-box.default">
									<div className="elementor-widget-container">
										<div className="elementor-image-box-wrapper">
											<figure className="elementor-image-box-img">
												<img
													loading="lazy"
													decoding="async"
													width="96"
													height="96"
													src="/images/Our-Service-Icon.png"
													className="attachment-full size-full wp-image-81"
													alt=""
												/>
											</figure>
											<div className="elementor-image-box-content">
												<h3 className="elementor-image-box-title">
													Interior Detailing
												</h3>
												<p className="elementor-image-box-description">
													Treat yourself and your car to a luxurious interior
													detailing session.
												</p>
											</div>
										</div>
									</div>
								</div>
								<div
									className="elementor-element elementor-element-124b333 elementor-widget elementor-widget-heading"
									data-id="124b333"
									data-element_type="widget"
									data-widget_type="heading.default">
									<div className="elementor-widget-container">
										<h2 className="elementor-heading-title elementor-size-default">
											Read more
										</h2>
									</div>
								</div>
							</div>
						</div>
						<div
							data-settings='{"animation":"zoomIn"}'
							className="elementor-element elementor-element-d7459ce e-flex e-con-boxed e-con e-child animated zoomIn"
							data-id="d7459ce"
							data-element_type="container">
							<div className="e-con-inner">
								<div
									className="elementor-element elementor-element-4ffde51 elementor-position-top elementor-widget elementor-widget-image-box"
									data-id="4ffde51"
									data-element_type="widget"
									data-widget_type="image-box.default">
									<div className="elementor-widget-container">
										<div className="elementor-image-box-wrapper">
											<figure className="elementor-image-box-img">
												<img
													loading="lazy"
													decoding="async"
													width="96"
													height="96"
													src="/images/Our-Service-Icon2.png"
													className="attachment-full size-full wp-image-82"
													alt=""
												/>
											</figure>
											<div className="elementor-image-box-content">
												<h3 className="elementor-image-box-title">
													Body Scratch Remover
												</h3>
												<p className="elementor-image-box-description">
													Bid farewell to scratches and imperfections with our
													scratch removal service.
												</p>
											</div>
										</div>
									</div>
								</div>
								<div
									className="elementor-element elementor-element-797ff9c elementor-widget elementor-widget-heading"
									data-id="797ff9c"
									data-element_type="widget"
									data-widget_type="heading.default">
									<div className="elementor-widget-container">
										<h2 className="elementor-heading-title elementor-size-default">
											Read more
										</h2>
									</div>
								</div>
							</div>
						</div>
						<div
							data-settings='{"animation":"fadeInLeft","animation_delay":1000}'
							className="elementor-element elementor-element-4ee7bef e-flex e-con-boxed e-con e-child animated fadeInLeft delay-1s"
							data-id="4ee7bef"
							data-element_type="container">
							<div className="e-con-inner">
								<div
									className="elementor-element elementor-element-b392e50 elementor-position-top elementor-widget elementor-widget-image-box"
									data-id="b392e50"
									data-element_type="widget"
									data-widget_type="image-box.default">
									<div className="elementor-widget-container">
										<div className="elementor-image-box-wrapper">
											<figure className="elementor-image-box-img">
												<img
													loading="lazy"
													decoding="async"
													width="96"
													height="96"
													src="/images/Our-Service-Icon4.png"
													className="attachment-full size-full wp-image-84"
													alt=""
												/>
											</figure>
											<div className="elementor-image-box-content">
												<h3 className="elementor-image-box-title">
													Car Engine Wash
												</h3>
												<p className="elementor-image-box-description">
													Ensure your engine's health with our comprehensive
													engine wash solution.
												</p>
											</div>
										</div>
									</div>
								</div>
								<div
									className="elementor-element elementor-element-813de2f elementor-widget elementor-widget-heading"
									data-id="813de2f"
									data-element_type="widget"
									data-widget_type="heading.default">
									<div className="elementor-widget-container">
										<h2 className="elementor-heading-title elementor-size-default">
											Read more
										</h2>
									</div>
								</div>
							</div>
						</div>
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
							<a
								className="elementor-button elementor-button-link elementor-size-sm"
								href="#">
								<span className="elementor-button-content-wrapper">
									<span className="elementor-button-text">More services</span>
								</span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(Services);
