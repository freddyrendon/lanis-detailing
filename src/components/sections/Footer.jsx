// import React from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
// 	faFacebook,
// 	faYoutube,
// 	faTwitter,
// 	faInstagram,
// } from "@fortawesome/free-brands-svg-icons";
// import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
// import "/src/css/footer.css";

// const Footer = () => {
// 	return (
// 		<div className="ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support">
// 			<div
// 				data-elementor-type="wp-post"
// 				data-elementor-id="263"
// 				className="elementor elementor-263"
// 				data-elementor-post-type="elementskit_template">
// 				<div
// 					className="elementor-element elementor-element-46c2cf1 e-flex e-con-boxed e-con e-parent"
// 					data-id="46c2cf1"
// 					data-element_type="container"
// 					data-settings='{"background_background":"classic","content_width":"boxed"}'
// 					data-core-v316-plus="true">
// 					<div className="e-con-inner">
// 						<div
// 							className="elementor-element elementor-element-f9d915b e-con-full e-flex e-con e-child"
// 							data-id="f9d915b"
// 							data-element_type="container"
// 							data-settings='{"content_width":"full"}'>
// 							<div
// 								className="elementor-element elementor-element-7c7a718 elementor-widget elementor-widget-image"
// 								data-id="7c7a718"
// 								data-element_type="widget"
// 								data-widget_type="image.default">
// 								<div className="elementor-widget-container">
// 									<img
// 										width="407"
// 										height="61"
// 										src="/images/logo.svg"
// 										className="attachment-large size-large wp-image-721"
// 										alt=""
// 										sizes="(max-width: 407px) 100vw, 407px"
// 									/>
// 								</div>
// 							</div>

// 							<div
// 								className="elementor-element elementor-element-93c5ad6 elementor-shape-circle e-grid-align-left e-grid-align-mobile-center elementor-grid-0 elementor-widget elementor-widget-social-icons"
// 								data-id="93c5ad6"
// 								data-element_type="widget"
// 								data-widget_type="social-icons.default">
// 								<div className="elementor-widget-container">
// 									<div className="elementor-social-icons-wrapper elementor-grid">
// 										<span className="elementor-grid-item">
// 											<a
// 												className="elementor-icon elementor-social-icon elementor-social-icon-instagram elementor-animation-float elementor-repeater-item-0878103"
// 												target="_blank">
// 												<span className="elementor-screen-only">Instagram</span>
// 												{/* <i className="fab fa-youtube" aria-hidden="true"></i> */}
// 												<FontAwesomeIcon
// 													icon={faInstagram}
// 													aria-hidden="true"
// 												/>
// 											</a>
// 										</span>
// 										<span className="elementor-grid-item">
// 											<a
// 												className="elementor-icon elementor-social-icon elementor-social-icon-twitter elementor-animation-float elementor-repeater-item-0878103"
// 												target="_blank">
// 												<span className="elementor-screen-only">Twitter</span>
// 												{/* <i className="fab fa-youtube" aria-hidden="true"></i> */}
// 												<FontAwesomeIcon icon={faTwitter} aria-hidden="true" />
// 											</a>
// 										</span>
// 										<span className="elementor-grid-item">
// 											<a
// 												className="elementor-icon elementor-social-icon elementor-social-icon-facebook elementor-animation-float elementor-repeater-item-d0ef4fc"
// 												target="_blank">
// 												<span className="elementor-screen-only">Facebook</span>
// 												{/* <i className="fab fa-facebook" aria-hidden="true"></i> */}
// 												<FontAwesomeIcon icon={faFacebook} aria-hidden="true" />
// 											</a>
// 										</span>
// 										<span className="elementor-grid-item">
// 											<a
// 												className="elementor-icon elementor-social-icon elementor-social-icon-youtube elementor-animation-float elementor-repeater-item-0878103"
// 												target="_blank">
// 												<span className="elementor-screen-only">Youtube</span>
// 												{/* <i className="fab fa-youtube" aria-hidden="true"></i> */}
// 												<FontAwesomeIcon icon={faYoutube} aria-hidden="true" />
// 											</a>
// 										</span>
// 									</div>
// 								</div>
// 							</div>
// 						</div>
// 						<div
// 							className="elementor-element elementor-element-bf5f6ee e-con-full e-flex e-con e-child"
// 							data-id="bf5f6ee"
// 							data-element_type="container"
// 							data-settings='{"content_width":"full"}'></div>

// 						<div
// 							className="elementor-element elementor-element-ff0d2eb e-con-full e-flex e-con e-child"
// 							data-id="ff0d2eb"
// 							data-element_type="container"
// 							data-settings='{"content_width":"full"}'>
// 							<div
// 								className="elementor-element elementor-element-4f95f7b elementor-widget elementor-widget-heading"
// 								data-id="4f95f7b"
// 								data-element_type="widget"
// 								data-widget_type="heading.default">
// 								<div className="elementor-widget-container">
// 									<h3 className="elementor-heading-title elementor-size-default">
// 										Quick Links
// 									</h3>
// 								</div>
// 							</div>
// 							<div
// 								className="elementor-element elementor-element-e34c6aa elementor-widget__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
// 								data-id="e34c6aa"
// 								data-element_type="widget"
// 								data-widget_type="icon-list.default">
// 								<div className="elementor-widget-container">
// 									<ul className="elementor-icon-list-items">
// 										<li className="elementor-icon-list-item">
// 											<span className="elementor-icon-list-icon">
// 												<i>
// 													<FontAwesomeIcon
// 														icon={faChevronRight}
// 														aria-hidden="true"
// 														className="chevron-right-icon"
// 													/>
// 												</i>
// 											</span>
// 											<span className="elementor-icon-list-text">FAQ</span>
// 										</li>
// 										<li className="elementor-icon-list-item">
// 											<span className="elementor-icon-list-icon">
// 												<i>
// 													<FontAwesomeIcon
// 														icon={faChevronRight}
// 														aria-hidden="true"
// 														className="chevron-right-icon"
// 													/>
// 												</i>
// 											</span>
// 											<span className="elementor-icon-list-text">News </span>
// 										</li>
// 										<li className="elementor-icon-list-item">
// 											<span className="elementor-icon-list-icon">
// 												<i>
// 													<FontAwesomeIcon
// 														icon={faChevronRight}
// 														aria-hidden="true"
// 														className="chevron-right-icon"
// 													/>
// 												</i>
// 											</span>
// 											<span className="elementor-icon-list-text">
// 												Coming Soon
// 											</span>
// 										</li>
// 									</ul>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// };

// export default Footer;




import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faYoutube,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import "/src/css/footer.css";

const Footer = () => {
  return (
    <div className="ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support">
      <div
        data-elementor-type="wp-post"
        data-elementor-id="263"
        className="elementor elementor-263"
        data-elementor-post-type="elementskit_template"
      >
        <div
          className="elementor-element elementor-element-46c2cf1 e-flex e-con-boxed e-con e-parent"
          data-id="46c2cf1"
          data-element_type="container"
          data-settings='{"background_background":"classic","content_width":"boxed"}'
          data-core-v316-plus="true"
        >
          <div className="e-con-inner">
            <div
              className="elementor-element elementor-element-f9d915b e-con-full e-flex e-con e-child"
              data-id="f9d915b"
              data-element_type="container"
              data-settings='{"content_width":"full"}'
            >
              <div
                className="elementor-element elementor-element-7c7a718 elementor-widget elementor-widget-image"
                data-id="7c7a718"
                data-element_type="widget"
                data-widget_type="image.default"
              >
                <div className="elementor-widget-container">
                  <img
                    width="407"
                    height="61"
                    src="/images/logo.svg"
                    className="attachment-large size-large wp-image-721"
                    alt=""
                    sizes="(max-width: 407px) 100vw, 407px"
                  />
                </div>
              </div>

              <div
                className="elementor-element elementor-element-93c5ad6 elementor-shape-circle e-grid-align-left e-grid-align-mobile-center elementor-grid-0 elementor-widget elementor-widget-social-icons"
                data-id="93c5ad6"
                data-element_type="widget"
                data-widget_type="social-icons.default"
              >
                <div className="elementor-widget-container">
                  <div className="elementor-social-icons-wrapper elementor-grid">
                    <span className="elementor-grid-item">
                      <a
                        className="elementor-icon elementor-social-icon elementor-social-icon-instagram elementor-animation-float elementor-repeater-item-0878103"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="elementor-screen-only">Instagram</span>
                        <FontAwesomeIcon
                          icon={faInstagram}
                          aria-hidden="true"
                        />
                      </a>
                    </span>
                    <span className="elementor-grid-item">
                      <a
                        className="elementor-icon elementor-social-icon elementor-social-icon-twitter elementor-animation-float elementor-repeater-item-0878103"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="elementor-screen-only">Twitter</span>
                        <FontAwesomeIcon icon={faTwitter} aria-hidden="true" />
                      </a>
                    </span>
                    <span className="elementor-grid-item">
                      <a
                        className="elementor-icon elementor-social-icon elementor-social-icon-facebook elementor-animation-float elementor-repeater-item-d0ef4fc"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="elementor-screen-only">Facebook</span>
                        <FontAwesomeIcon icon={faFacebook} aria-hidden="true" />
                      </a>
                    </span>
                    <span className="elementor-grid-item">
                      <a
                        className="elementor-icon elementor-social-icon elementor-social-icon-youtube elementor-animation-float elementor-repeater-item-0878103"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="elementor-screen-only">Youtube</span>
                        <FontAwesomeIcon icon={faYoutube} aria-hidden="true" />
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="elementor-element elementor-element-bf5f6ee e-con-full e-flex e-con e-child"
              data-id="bf5f6ee"
              data-element_type="container"
              data-settings='{"content_width":"full"}'
            ></div>

            <div
              className="elementor-element elementor-element-ff0d2eb e-con-full e-flex e-con e-child"
              data-id="ff0d2eb"
              data-element_type="container"
              data-settings='{"content_width":"full"}'
            >
              <div
                className="elementor-element elementor-element-4f95f7b elementor-widget elementor-widget-heading"
                data-id="4f95f7b"
                data-element_type="widget"
                data-widget_type="heading.default"
              >
                <div className="elementor-widget-container">
                  <h3 className="elementor-heading-title elementor-size-default">
                    Quick Links
                  </h3>
                </div>
              </div>
              <div
                className="elementor-element elementor-element-e34c6aa elementor-widget__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
                data-id="e34c6aa"
                data-element_type="widget"
                data-widget_type="icon-list.default"
              >
                <div className="elementor-widget-container">
                  <ul className="elementor-icon-list-items">
                    <li className="elementor-icon-list-item">
                      <a href="/faq" className="elementor-icon-list-link">
                        <span className="elementor-icon-list-icon">
                          <i>
                            <FontAwesomeIcon
                              icon={faChevronRight}
                              aria-hidden="true"
                              className="chevron-right-icon"
                            />
                          </i>
                        </span>
                        <span className="elementor-icon-list-text">FAQ</span>
                      </a>
                    </li>
                    <li className="elementor-icon-list-item">
                      <a href="/contact" className="elementor-icon-list-link">
                        <span className="elementor-icon-list-icon">
                          <i>
                            <FontAwesomeIcon
                              icon={faChevronRight}
                              aria-hidden="true"
                              className="chevron-right-icon"
                            />
                          </i>
                        </span>
                        <span className="elementor-icon-list-text">Contact</span>
                      </a>
                    </li>
                    <li className="elementor-icon-list-item">
                      <a href="/services" className="elementor-icon-list-link">
                        <span className="elementor-icon-list-icon">
                          <i>
                            <FontAwesomeIcon
                              icon={faChevronRight}
                              aria-hidden="true"
                              className="chevron-right-icon"
                            />
                          </i>
                        </span>
                        <span className="elementor-icon-list-text">Services</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
