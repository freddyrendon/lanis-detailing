import React from "react";
import { Link } from 'react-router-dom';
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";

const AboutUs = () => {
	return (
		<div
			className="elementor-element elementor-element-6cf0a37 e-flex e-con-boxed e-con e-parent"
			data-id="6cf0a37"
			data-element_type="container"
			data-settings='{"background_background":"classic","content_width":"boxed"}'
			data-core-v316-plus="true">
			<div className="e-con-inner">
				<div
					className="elementor-element elementor-element-c1e7e0d e-flex e-con-boxed e-con e-child"
					data-id="c1e7e0d"
					data-element_type="container"
					data-settings='{"content_width":"boxed"}'>
					<div className="e-con-inner">
						<div
							data-settings='{"animation":"fadeInDown"}'
							className="elementor-element elementor-element-130ff57 elementor-absolute elementor-hidden-mobile elementor-widget elementor-widget-image animated fadeInDown"
							data-id="130ff57"
							data-element_type="widget"
							data-widget_type="image.default">
							<div className="elementor-widget-container">
								<img
									decoding="async"
									width="185"
									height="185"
									src="/images/about-us-Foto-2.png"
									className="attachment-large size-large wp-image-238"
									alt=""
									srcSet="
                    /images/about-us-Foto-2.png 185w,
                    /images/about-us-Foto-2.png 150w
                  "
									sizes="(max-width: 185px) 100vw, 185px"
								/>
							</div>
						</div>

						<div
							className="elementor-element elementor-element-ddcddc6 elementor-widget elementor-widget-image animated fadeInLeft"
							data-id="ddcddc6"
							data-element_type="widget"
							data-widget_type="image.default"
							data-settings='{"animation":"fadeInLeft"}'>
							<div className="elementor-widget-container">
								<img
									loading="lazy"
									decoding="async"
									width="722"
									height="688"
									src="/images/About-Us-foto.png"
									className="attachment-large size-large wp-image-237"
									alt=""
									srcSet="
                    /images/About-Us-foto.png 722w,
                    /images/About-Us-foto.png 300w
                  "
									sizes="(max-width: 722px) 100vw, 722px"
								/>
							</div>
						</div>
					</div>
				</div>

				<div
					className="elementor-element elementor-element-5672a44 e-flex e-con-boxed e-con e-child"
					data-id="5672a44"
					data-element_type="container"
					data-settings='{"content_width":"boxed"}'>
					<div className="e-con-inner">
						<div
							className="elementor-element elementor-element-9b5d6e1 elementor-widget elementor-widget-heading animated fadeInRight"
							data-id="9b5d6e1"
							data-element_type="widget"
							data-widget_type="heading.default"
							data-settings='{"animation":"fadeInRight"}'>
							<div className="elementor-widget-container">
								<h2 className="elementor-heading-title elementor-size-default">
									About us
								</h2>
							</div>
						</div>

						<div
							className="elementor-element elementor-element-d843e39 elementor-widget__width-inherit elementor-widget elementor-widget-heading animated fadeInRight"
							data-id="d843e39"
							data-element_type="widget"
							data-widget_type="heading.default"
							data-settings='{"animation":"fadeInRight"}'>
							<div className="elementor-widget-container">
								<h2 className="elementor-heading-title elementor-size-default">
									More than Just a Car Wash
								</h2>
							</div>
						</div>

						<div
							className="elementor-element elementor-element-05655e8 elementor-widget elementor-widget-text-editor animated fadeInRight"
							data-id="05655e8"
							data-element_type="widget"
							data-widget_type="text-editor.default"
							data-settings='{"animation":"fadeInRight"}'>
							<div className="elementor-widget-container">
								<p>
									At Lani's, we're not just in the business of auto detailing -
									we're in the business of passion. Our team of dedicated car
									enthusiasts brings together years of experience and a shared
									love for all things automotive. From classic cars to modern
									marvels, we treat every vehicle with the care and attention it
									deserves, delivering results that speak for themselves.
								</p>
							</div>
						</div>

						<div
							className="elementor-element elementor-element-274ff5f elementor-mobile-align-center elementor-widget elementor-widget-button animated fadeInUp"
							data-id="274ff5f"
							data-element_type="widget"
							data-widget_type="button.default"
							data-settings='{"animation":"fadeInUp"}'>
							<div className="elementor-widget-container">
								<div className="elementor-button-wrapper">
									<Link
										className="elementor-button elementor-button-link elementor-size-sm"
										to="/about">
										<span className="elementor-button-content-wrapper">
											<span className="elementor-button-text">Learn more</span>
										</span>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(AboutUs);
