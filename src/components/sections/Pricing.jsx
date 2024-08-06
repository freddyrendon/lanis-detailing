import React from "react";
import { Link } from 'react-router-dom';
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import "/src/css/pricing.css";

const Pricing = () => {
	return (
		<div
			className="elementor-element elementor-element-990c7bc e-flex e-con-boxed e-con e-parent"
			data-id="990c7bc"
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
					className="elementor-element elementor-element-be17fd9 e-con-full e-flex e-con e-child"
					data-id="be17fd9"
					data-element_type="container"
					data-settings='{"content_width":"full"}'>
					<div
						className="elementor-element elementor-element-75ac8ca e-con-full e-flex e-con e-child animated fadeInLeft"
						data-id="75ac8ca"
						data-settings='{"content_width":"full","animation":"fadeInLeft"}'
						data-element_type="container">
						<div
							className="elementor-element elementor-element-5459273 elementor-widget elementor-widget-heading"
							data-id="5459273"
							data-element_type="widget"
							data-widget_type="heading.default"></div>
						<div
							className="elementor-element elementor-element-0ab4685 elementor-widget__width-initial elementor-widget elementor-widget-heading"
							data-id="0ab4685"
							data-element_type="widget"
							data-widget_type="heading.default">
							<div className="elementor-widget-container">
								<h2 className="elementor-heading-title elementor-size-default">
									Pricing Plan
								</h2>
							</div>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-0f25caa e-flex e-con-boxed e-con e-child"
						data-id="0f25caa"
						data-element_type="container"
						data-settings='{"background_background":"classic","content_width":"boxed"}'>
						<div className="e-con-inner">
							<div
								className="elementor-element elementor-element-bf4a6f7 e-flex e-con-boxed e-con e-child animated fadeInRight"
								data-id="bf4a6f7"
								data-settings='{"background_background":"classic","content_width":"boxed","animation":"fadeInRight"}'
								data-element_type="container">
								<div className="e-con-inner">
									<div
										className="elementor-element elementor-element-9bdce65 elementor-widget-mobile__width-inherit elementor-widget elementor-widget-heading"
										data-id="9bdce65"
										data-element_type="widget"
										data-widget_type="heading.default">
										<div className="elementor-widget-container">
											<h2 className="elementor-heading-title elementor-size-default">
												Custom plan?
											</h2>
										</div>
									</div>
									<div
										className="elementor-element elementor-element-625bc08 elementor-mobile-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
										data-id="625bc08"
										data-element_type="widget"
										data-widget_type="icon-list.default">
										<div className="elementor-widget-container">
											<ul className="elementor-icon-list-items">
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faPhone}
															aria-hidden="true"
															style={{
																color: "transparent",
																stroke: "black",
																strokeWidth: "20",
															}}
														/>
													</span>
													<span className="elementor-icon-list-text">
														+1 917-555-5555
													</span>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div
					className="elementor-element elementor-element-e49de23 e-con-full e-flex e-con e-child animated fadeInLeft"
					data-id="e49de23"
					data-settings='{"content_width":"full","background_background":"classic","animation":"fadeInLeft"}'
					data-element_type="container">
					<div
						className="elementor-element elementor-element-1831c53 elementor-widget elementor-widget-image"
						data-id="1831c53"
						data-element_type="widget"
						data-widget_type="image.default">
						<div className="elementor-widget-container">
							<img
								loading="lazy"
								decoding="async"
								width="116"
								height="116"
								src="/images/full-deep-Icon.png"
								className="attachment-large size-large wp-image-99"
								alt=""
							/>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-8e0128e elementor-widget elementor-widget-heading"
						data-id="8e0128e"
						data-element_type="widget"
						data-widget_type="heading.default">
						<div className="elementor-widget-container">
							<h2 className="elementor-heading-title elementor-size-default">
								Supreme Gleam Bundle
							</h2>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-b47fee4 elementor-widget elementor-widget-text-editor"
						data-id="b47fee4"
						data-element_type="widget"
						data-widget_type="text-editor.default">
						<div className="elementor-widget-container">
							<p>
								Experience unparalleled luxury with our Supreme Gleam Bundle.
								From meticulous interior detailing to flawless exterior
								polishing, give your car the ultimate shine and protection it
								deserves.
							</p>
						</div>
					</div>

					<div
						className="elementor-element elementor-element-fb8a338 elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
						data-id="fb8a338"
						data-element_type="widget"
						data-widget_type="icon-list.default">
						<div className="elementor-widget-container">
							<ul className="elementor-icon-list-items">
								<li className="elementor-icon-list-item">
									<span className="elementor-icon-list-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>
									<span className="elementor-icon-list-text">
										Elite Care Bundle
									</span>
								</li>
								<li className="elementor-icon-list-item">
									<span className="elementor-icon-list-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>
									<span className="elementor-icon-list-text">
										Clay Bar Treatment
									</span>
								</li>
								<li className="elementor-icon-list-item">
									<span className="elementor-icon-list-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>
									<span className="elementor-icon-list-text">
										High-end Wax/Sealant
									</span>
								</li>
								<li className="elementor-icon-list-item">
									<span className="elementor-icon-list-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>
									<span className="elementor-icon-list-text">
										Deep Interior Shampoo &amp; Conditioning
									</span>
								</li>
								<li className="elementor-icon-list-item">
									<span className="elementor-icon-list-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>
									<span className="elementor-icon-list-text">
										Engine Bay Cleaning
									</span>
								</li>
							</ul>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-50b55c3 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"
						data-id="50b55c3"
						data-element_type="widget"
						data-widget_type="divider.default">
						<div className="elementor-widget-container">
							<div className="elementor-divider">
								<span className="elementor-divider-separator"></span>
							</div>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-ae7a520 e-flex e-con-boxed e-con e-child"
						data-id="ae7a520"
						data-element_type="container"
						data-settings='{"content_width":"boxed"}'>
						<div className="e-con-inner">
							<div
								className="elementor-element elementor-element-671a6b3 elementor-widget elementor-widget-heading"
								data-id="671a6b3"
								data-element_type="widget"
								data-widget_type="heading.default">
								<div className="elementor-widget-container">
									<h2 className="elementor-heading-title elementor-size-default">
										$200
									</h2>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-90c286b elementor-widget elementor-widget-button"
								data-id="90c286b"
								data-element_type="widget"
								data-widget_type="button.default">
								<div className="elementor-widget-container">
									<div className="elementor-button-wrapper">
										<Link
											className="elementor-button elementor-button-link elementor-size-sm"
											to="/services">
											<span className="elementor-button-content-wrapper">
												<span className="elementor-button-text">Book now</span>
											</span>
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div
					className="elementor-element elementor-element-34e40bf e-con-full e-flex e-con e-child"
					data-id="34e40bf"
					data-element_type="container"
					data-settings='{"content_width":"full"}'>
					<div
						data-settings='{"animation":"fadeInRight"}'
						className="elementor-element elementor-element-50f07c0 e-flex e-con-boxed e-con e-child animated fadeInRight"
						data-id="50f07c0"
						// data-settings='{"background_background":"classic","content_width":"boxed"}'
						data-element_type="container">
						<div className="e-con-inner">
							<div
								className="elementor-element elementor-element-e3c5210 elementor-position-left elementor-vertical-align-middle elementor-widget elementor-widget-image-box"
								data-id="e3c5210"
								data-element_type="widget"
								data-widget_type="image-box.default">
								<div className="elementor-widget-container">
									<div className="elementor-image-box-wrapper">
										<figure className="elementor-image-box-img">
											<img
												loading="lazy"
												decoding="async"
												width="100"
												height="100"
												src="/images/Standard-Detail-Icon.png"
												className="attachment-full size-full wp-image-100"
												alt=""
											/>
										</figure>
										<div className="elementor-image-box-content">
											<h3 className="elementor-image-box-title">
												Elite Care Bundle
											</h3>
											<p className="elementor-image-box-description">
												Keep your car looking its best with our Elite Care
												Bundle. This package combines essential detailing
												services for both interior and exterior, ensuring a
												refreshed and rejuvenated appearance.
											</p>
										</div>
									</div>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-3c7b891 e-flex e-con-boxed e-con e-child"
								data-id="3c7b891"
								data-element_type="container"
								data-settings='{"content_width":"boxed"}'>
								<div className="e-con-inner">
									<div
										className="elementor-element elementor-element-2c51afe elementor-widget__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
										data-id="2c51afe"
										data-element_type="widget"
										data-widget_type="icon-list.default">
										<div className="elementor-widget-container">
											<ul className="elementor-icon-list-items">
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Prime Care Bundle
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Air Vents Steam Cleaned
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Full Interior Wipe Down
													</span>
												</li>
											</ul>
										</div>
									</div>
									<div
										className="elementor-element elementor-element-bfe4c75 elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
										data-id="bfe4c75"
										data-element_type="widget"
										data-widget_type="icon-list.default">
										<div className="elementor-widget-container">
											<ul className="elementor-icon-list-items">
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Air Freshner
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Blow Out Cracks &amp; Crevices
													</span>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-2aabab7 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"
								data-id="2aabab7"
								data-element_type="widget"
								data-widget_type="divider.default">
								<div className="elementor-widget-container">
									<div className="elementor-divider">
										<span className="elementor-divider-separator"></span>
									</div>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-b2e8904 e-flex e-con-boxed e-con e-child"
								data-id="b2e8904"
								data-element_type="container"
								data-settings='{"content_width":"boxed"}'>
								<div className="e-con-inner">
									<div
										className="elementor-element elementor-element-729615d elementor-widget elementor-widget-heading"
										data-id="729615d"
										data-element_type="widget"
										data-widget_type="heading.default">
										<div className="elementor-widget-container">
											<h2 className="elementor-heading-title elementor-size-default">
												$125
											</h2>
										</div>
									</div>
									<div
										className="elementor-element elementor-element-72e49d6 elementor-widget elementor-widget-button"
										data-id="72e49d6"
										data-element_type="widget"
										data-widget_type="button.default">
										<div className="elementor-widget-container">
											<div className="elementor-button-wrapper">
													<Link
														className="elementor-button elementor-button-link elementor-size-sm"
														to="/services">
														<span className="elementor-button-content-wrapper">
															<span className="elementor-button-text">Book now</span>
														</span>
													</Link>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className="elementor-element elementor-element-2c14e45 e-flex e-con-boxed e-con e-child animated fadeInRight"
						data-settings='{"background_background":"classic","content_width":"boxed","animation":"fadeInRight"}'
						data-id="2c14e45"
						data-element_type="container">
						<div className="e-con-inner">
							<div
								className="elementor-element elementor-element-ee058d6 elementor-widget elementor-widget-heading"
								data-id="ee058d6"
								data-element_type="widget"
								data-widget_type="heading.default">
								<div className="elementor-widget-container">
									<h2 className="elementor-heading-title elementor-size-default">
										Prime Care Bundle
									</h2>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-a4168cc e-flex e-con-boxed e-con e-child"
								data-id="a4168cc"
								data-element_type="container"
								data-settings='{"content_width":"boxed"}'>
								<div className="e-con-inner">
									<div
										className="elementor-element elementor-element-9a8949a elementor-widget__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
										data-id="9a8949a"
										data-element_type="widget"
										data-widget_type="icon-list.default">
										<div className="elementor-widget-container">
											<ul className="elementor-icon-list-items">
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Mega Foam Bath Exterior
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Interior Vacuumed
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														Chamois Drying
													</span>
												</li>
											</ul>
										</div>
									</div>
									<div
										className="elementor-element elementor-element-dd13dbc elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
										data-id="dd13dbc"
										data-element_type="widget"
										data-widget_type="icon-list.default">
										<div className="elementor-widget-container">
											<ul className="elementor-icon-list-items">
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														All Floor Mats Washed
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														High Gloss Tires Shine Glossing
													</span>
												</li>
												<li className="elementor-icon-list-item">
													<span className="elementor-icon-list-icon">
														<FontAwesomeIcon
															icon={faCheck}
															aria-hidden="true"
														/>
													</span>
													<span className="elementor-icon-list-text">
														All Windows / Rain X (Inside &amp; Outside)
													</span>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-c47ac10 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"
								data-id="c47ac10"
								data-element_type="widget"
								data-widget_type="divider.default">
								<div className="elementor-widget-container">
									<div className="elementor-divider">
										<span className="elementor-divider-separator"></span>
									</div>
								</div>
							</div>
							<div
								className="elementor-element elementor-element-2e53ee6 e-flex e-con-boxed e-con e-child"
								data-id="2e53ee6"
								data-element_type="container"
								data-settings='{"content_width":"boxed"}'>
								<div className="e-con-inner">
									<div
										className="elementor-element elementor-element-be7632a elementor-widget elementor-widget-heading"
										data-id="be7632a"
										data-element_type="widget"
										data-widget_type="heading.default">
										<div className="elementor-widget-container">
											<h2 className="elementor-heading-title elementor-size-default">
												$65
											</h2>
										</div>
									</div>
									<div
										className="elementor-element elementor-element-ce7f7cb elementor-widget elementor-widget-button"
										data-id="ce7f7cb"
										data-element_type="widget"
										data-widget_type="button.default">
										<div className="elementor-widget-container">
											<div className="elementor-button-wrapper">
												<Link
													className="elementor-button elementor-button-link elementor-size-sm"
													to="/services">
													<span className="elementor-button-content-wrapper">
														<span className="elementor-button-text">Book now</span>
													</span>
												</Link>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(Pricing);
