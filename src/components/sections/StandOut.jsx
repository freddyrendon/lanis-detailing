import React from "react";
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";
import standout from "../data/standout.json";

const StandOut = () => {
	return (
		<div
			className="elementor-element elementor-element-e976b1d e-flex e-con-boxed e-con e-parent"
			data-id="e976b1d"
			data-element_type="container"
			data-settings='{"background_background":"classic","content_width":"boxed"}'
			data-core-v316-plus="true">
			<div className="e-con-inner">
				<div
					className="elementor-element elementor-element-94b12dc elementor-widget elementor-widget-heading animated fadeInUp"
					data-id="94b12dc"
					data-element_type="widget"
					data-settings='{"animation":"fadeInUp"}'
					data-widget_type="heading.default">
					<div className="elementor-widget-container">
						<h2 className="elementor-heading-title elementor-size-default">
							Why We Stand Out?
						</h2>
					</div>
				</div>
				<div
					className="elementor-element elementor-element-c51e639 elementor-widget elementor-widget-heading animated fadeInUp"
					data-id="c51e639"
					data-element_type="widget"
					data-settings='{"animation":"fadeInUp"}'
					data-widget_type="heading.default">
					<div className="elementor-widget-container">
						<h2 className="elementor-heading-title elementor-size-default">
							More Than a Decade of Excellence in Car Care
						</h2>
					</div>
				</div>

				<div
					className="elementor-element elementor-element-a0c869e e-flex e-con-boxed e-con e-child"
					data-id="a0c869e"
					data-element_type="container"
					data-settings='{"content_width":"boxed"}'>
					<div className="e-con-inner">
						{standout.map((item, i) => (
							<div
								key={i}
								data-settings='{"animation":"zoomIn"}'
								className={`elementor-element elementor-element-${item.outerClass} elementor-widget__width-initial elementor-widget-mobile__width-initial elementor-position-top elementor-widget elementor-widget-image-box animated zoomIn`}
								data-element_type="widget"
								data-widget_type="image-box.default">
								<div className="elementor-widget-container">
									<div className="elementor-image-box-wrapper">
										<figure className="elementor-image-box-img">
											<img
												loading="lazy"
												decoding="async"
												width="72"
												height="72"
												src={item.icon}
												className="attachment-full size-full wp-image-134"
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
						))}
					</div>
				</div>
				<div
					className="elementor-element elementor-element-50dfef7 e-flex e-con-boxed e-con e-child"
					data-id="50dfef7"
					data-element_type="container"
					data-settings='{"content_width":"boxed"}'>
					<div className="e-con-inner">
						<div
							className="elementor-element elementor-element-b86cd69 elementor-widget elementor-widget-image animated fadeInLeft"
							data-id="b86cd69"
							data-element_type="widget"
							data-settings='{"animation":"fadeInLeft"}'
							data-widget_type="image.default">
							<div className="elementor-widget-container">
								<img
									loading="lazy"
									decoding="async"
									width="477"
									height="337"
									src="/images/Why-choose-us-Left-image.png"
									className="attachment-large size-large wp-image-154"
									alt=""
									srcSet="
								/images/Why-choose-us-Left-image.png         477w,
								/images/Why-choose-us-Left-image.png 300w
							"
									sizes="(max-width: 477px) 100vw, 477px"
								/>
							</div>
						</div>
						<div
							className="elementor-element elementor-element-836ee0d elementor-absolute elementor-widget elementor-widget-image animated zoomIn"
							data-id="836ee0d"
							data-element_type="widget"
							data-settings='{"_position":"absolute","animation":"zoomIn"}'
							data-widget_type="image.default">
							<div className="elementor-widget-container">
								<img
									loading="lazy"
									decoding="async"
									width="200"
									height="200"
									src="/images/raunder-why-choose-us.png"
									className="attachment-large size-large wp-image-153"
									alt=""
									srcSet="
								/images/raunder-why-choose-us.png         200w,
								/images/raunder-why-choose-us.png 150w
							"
									sizes="(max-width: 200px) 100vw, 200px"
								/>
							</div>
						</div>
						<div
							className="elementor-element elementor-element-8cfa476 elementor-widget elementor-widget-image animated fadeInRight"
							data-id="8cfa476"
							data-element_type="widget"
							data-settings='{"animation":"fadeInRight"}'
							data-widget_type="image.default">
							<div className="elementor-widget-container">
								<img
									loading="lazy"
									decoding="async"
									width="597"
									height="421"
									src="/images/why-choose-us-right-.png"
									className="attachment-large size-large wp-image-155"
									alt=""
									srcSet="
								/images/why-choose-us-right-.png        597w,
								/images/why-choose-us-right-.png 300w
							"
									sizes="(max-width: 597px) 100vw, 597px"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(StandOut);
