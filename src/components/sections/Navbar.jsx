// import React from "react";
// import { Link } from "react-router-dom";
// import "/src/css/navbar.css";

// const handleMenu = () => {
// 	const menuContainer = document.getElementById("ekit-megamenu-header");
// 	const menuOverlay = document.querySelector(".elementskit-menu-overlay");

// 	menuContainer.classList.toggle("active");
// 	menuOverlay.classList.toggle("active");
// };

// const Navbar = () => {
// 	return (
// 		<div className="ekit-template-content-markup ekit-template-content-header ekit-template-content-theme-support">
// 			<div
// 				data-elementor-type="wp-post"
// 				data-elementor-id="245"
// 				className="elementor elementor-245"
// 				data-elementor-post-type="elementskit_template">
// 				<div
// 					className="elementor-element elementor-element-3a4dbba e-flex e-con-boxed e-con e-parent"
// 					data-id="3a4dbba"
// 					data-element_type="container"
// 					data-settings='{"content_width":"boxed"}'
// 					data-core-v316-plus="true">
// 					<div className="e-con-inner">
// 						<div
// 							className="elementor-element elementor-element-2f1b044 elementor-widget elementor-widget-image"
// 							data-id="2f1b044"
// 							data-element_type="widget"
// 							data-widget_type="image.default">
// 							<div className="elementor-widget-container">
// 								<a href="#">
// 									<img
// 										src="/images/logo.svg"
// 										width="407"
// 										height="61"
// 										className="attachment-large size-large wp-image-721"
// 										alt=""
// 										sizes="(max-width: 407px) 100vw, 407px"
// 									/>
// 								</a>
// 							</div>
// 						</div>
// 						<div
// 							className="elementor-element elementor-element-634c798 elementor-widget elementor-widget-ekit-nav-menu"
// 							data-id="634c798"
// 							data-element_type="widget"
// 							data-widget_type="ekit-nav-menu.default">
// 							<div className="elementor-widget-container">
// 								<div
// 									className="ekit-wid-con ekit_menu_responsive_tablet"
// 									data-hamburger-icon=""
// 									data-hamburger-icon-type="icon"
// 									data-responsive-breakpoint="1024">
// 									<button
// 										className="elementskit-menu-hamburger elementskit-menu-toggler"
// 										type="button"
// 										aria-label="hamburger-icon"
// 										onClick={handleMenu}>
// 										<span className="elementskit-menu-hamburger-icon"></span>
// 										<span className="elementskit-menu-hamburger-icon"></span>
// 										<span className="elementskit-menu-hamburger-icon"></span>
// 									</button>
// 									<div
// 										id="ekit-megamenu-header"
// 										className="elementskit-menu-container elementskit-menu-offcanvas-elements elementskit-navbar-nav-default ekit-nav-menu-one-page-no ekit-nav-dropdown-hover">
// 										<ul
// 											id="menu-header"
// 											className="elementskit-navbar-nav elementskit-menu-po-center submenu-click-on-icon">
// 											<li
// 												id="menu-item-254"
// 												className="menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-254 nav-item elementskit-mobile-builder-content active"
// 												data-vertical-menu="750px">
// 												<a href="#" className="ekit-menu-nav-link active">
// 													Home
// 												</a>
// 											</li>
// 											<li
// 												id="menu-item-255"
// 												className="menu-item menu-item-type-custom menu-item-object-custom menu-item-255 nav-item elementskit-mobile-builder-content"
// 												data-vertical-menu="750px">
// 												<a href="#" className="ekit-menu-nav-link">
// 													About
// 												</a>
// 											</li>

// 											{/* {" "} */}
// 											<li
// 												id="menu-item-596"
// 												className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-596 nav-item elementskit-dropdown-has relative_position elementskit-dropdown-menu-default_width elementskit-mobile-builder-content"
// 												data-vertical-menu="750px">
// 												<Link to={"/services/"}>
// 													<a
// 														href="#"
// 														className="ekit-menu-nav-link ekit-menu-dropdown-toggle">
// 														Services
// 													</a>
// 												</Link>
// 												{/* <ul className="elementskit-dropdown elementskit-submenu-panel">
// 													<li
// 														id="menu-item-262"
// 														className="menu-item menu-item-type-custom menu-item-object-custom menu-item-262 nav-item elementskit-mobile-builder-content"
// 														data-vertical-menu="750px">
// 														<a href="#" className="dropdown-item">
// 															Service
// 														</a>
// 													</li>

// 													<li
// 														id="menu-item-595"
// 														className="menu-item menu-item-type-custom menu-item-object-custom menu-item-595 nav-item elementskit-mobile-builder-content"
// 														data-vertical-menu="750px">
// 														<a href="#" className="dropdown-item">
// 															Service Details
// 														</a>
// 													</li>
// 												</ul> */}
// 											</li>
// 										</ul>
// 										<div className="elementskit-nav-identity-panel">
// 											<div className="elementskit-site-title">
// 												<a
// 													className="elementskit-nav-logo"
// 													href="/"
// 													target="_self"
// 													rel="">
// 													<img src="" title="" alt="" />
// 												</a>
// 											</div>
// 											<button
// 												className="elementskit-menu-close elementskit-menu-toggler"
// 												type="button"
// 												onClick={handleMenu}>
// 												X
// 											</button>
// 										</div>
// 									</div>

// 									<div
// 										className="elementskit-menu-overlay elementskit-menu-offcanvas-elements elementskit-menu-toggler ekit-nav-menu--overlay"
// 										onClick={handleMenu}></div>
// 								</div>
// 							</div>
// 						</div>
// 						<div
// 							className="elementor-element elementor-element-b8241de elementor-align-right elementor-mobile-align-center elementor-widget elementor-widget-button"
// 							data-id="b8241de"
// 							data-element_type="widget"
// 							data-widget_type="button.default">
// 							<div className="elementor-widget-container">
// 								<div className="elementor-button-wrapper">
// 									<a
// 										className="elementor-button elementor-button-link elementor-size-sm"
// 										href="./contact.html">
// 										<span className="elementor-button-content-wrapper">
// 											<span className="elementor-button-text">Contact</span>
// 										</span>
// 									</a>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// };

// export default Navbar;






import React, { useState } from "react";
import { Link } from "react-router-dom";
import "/src/css/navbar.css";

// Function to handle menu toggling
const handleMenu = () => {
  const menuContainer = document.getElementById("ekit-megamenu-header");
  const menuOverlay = document.querySelector(".elementskit-menu-overlay");

  menuContainer.classList.toggle("active");
  menuOverlay.classList.toggle("active");
};

// Navbar component
const Navbar = () => {
  const [isCartModalActive, setCartModalActive] = useState(false);

  // Toggle cart modal visibility
  const toggleCartModal = () => {
    setCartModalActive(!isCartModalActive);
  };

  return (
    <div className="ekit-template-content-markup ekit-template-content-header ekit-template-content-theme-support">
      <div
        data-elementor-type="wp-post"
        data-elementor-id="245"
        className="elementor elementor-245"
        data-elementor-post-type="elementskit_template">
        <div
          className="elementor-element elementor-element-3a4dbba e-flex e-con-boxed e-con e-parent"
          data-id="3a4dbba"
          data-element_type="container"
          data-settings='{"content_width":"boxed"}'
          data-core-v316-plus="true">
          <div className="e-con-inner">
            <div
              className="elementor-element elementor-element-2f1b044 elementor-widget elementor-widget-image"
              data-id="2f1b044"
              data-element_type="widget"
              data-widget_type="image.default">
              <div className="elementor-widget-container">
                <a href="/">
                  <img
                    src="/images/logo.svg"
                    width="407"
                    height="61"
                    className="attachment-large size-large wp-image-721"
                    alt=""
                    sizes="(max-width: 407px) 100vw, 407px"
                  />
                </a>
              </div>
            </div>
            <div
              className="elementor-element elementor-element-634c798 elementor-widget elementor-widget-ekit-nav-menu"
              data-id="634c798"
              data-element_type="widget"
              data-widget_type="ekit-nav-menu.default">
              <div className="elementor-widget-container">
                <div
                  className="ekit-wid-con ekit_menu_responsive_tablet"
                  data-hamburger-icon=""
                  data-hamburger-icon-type="icon"
                  data-responsive-breakpoint="1024">
                  <button
                    className="elementskit-menu-hamburger elementskit-menu-toggler"
                    type="button"
                    aria-label="hamburger-icon"
                    onClick={handleMenu}>
                    <span className="elementskit-menu-hamburger-icon"></span>
                    <span className="elementskit-menu-hamburger-icon"></span>
                    <span className="elementskit-menu-hamburger-icon"></span>
                  </button>
                  <div
                    id="ekit-megamenu-header"
                    className="elementskit-menu-container elementskit-menu-offcanvas-elements elementskit-navbar-nav-default ekit-nav-menu-one-page-no ekit-nav-dropdown-hover">
                    <ul
                      id="menu-header"
                      className="elementskit-navbar-nav elementskit-menu-po-center submenu-click-on-icon">
                      <li
                        id="menu-item-254"
                        className="menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-254 nav-item elementskit-mobile-builder-content active"
                        data-vertical-menu="750px">
							<Link to={"/"}>
                        		<a href="#" className="ekit-menu-nav-link active">
                          			Home
                        		</a>
							</Link>
                      </li>
                      <li
                        id="menu-item-255"
                        className="menu-item menu-item-type-custom menu-item-object-custom menu-item-255 nav-item elementskit-mobile-builder-content"
                        data-vertical-menu="750px">
                        <Link to={"/about/"}>
                          <a href="#" className="ekit-menu-nav-link">
                            About
                          </a>
                        </Link>
                      </li>
                      <li
                        id="menu-item-596"
                        className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-596 nav-item elementskit-dropdown-has relative_position elementskit-dropdown-menu-default_width elementskit-mobile-builder-content"
                        data-vertical-menu="750px">
                        <Link to={"/services/"}>
                          <a
                            href="#"
                            className="ekit-menu-nav-link ekit-menu-dropdown-toggle">
                            Services
                          </a>
                        </Link>
                      </li>
					                       <li
                        id="menu-item-597"
                        className="menu-item menu-item-type-custom menu-item-object-custom menu-item-597 nav-item elementskit-mobile-builder-content"
                        data-vertical-menu="750px">
                        <Link to={"/faq/"}>
                          <a
                            href="#"
                            className="ekit-menu-nav-link">
                            FAQ
                          </a>
                        </Link>
                      </li>
                      <li
                        id="menu-item-598"
                        className="menu-item menu-item-type-custom menu-item-object-custom menu-item-598 nav-item elementskit-mobile-builder-content"
                        data-vertical-menu="750px">
                        <Link to={"/contact/"}>
                          <a
                            href="#"
                            className="ekit-menu-nav-link">
                            Contact
                          </a>
                        </Link>
                      </li>

                    </ul>
                    <div className="elementskit-nav-identity-panel">
                      <div className="elementskit-site-title">
                        <a
                          className="elementskit-nav-logo"
                          href="/"
                          target="_self"
                          rel="">
                          <img src="" title="" alt="" />
                        </a>
                      </div>
                      <button
                        className="elementskit-menu-close elementskit-menu-toggler"
                        type="button"
                        onClick={handleMenu}>
                        X
                      </button>
                    </div>
                  </div>

                  <div
                    className="elementskit-menu-overlay elementskit-menu-offcanvas-elements elementskit-menu-toggler ekit-nav-menu--overlay"
                    onClick={handleMenu}></div>
                </div>
              </div>
            </div>
            {/* <div
              className="elementor-element elementor-element-b8241de elementor-align-right elementor-mobile-align-center elementor-widget elementor-widget-button"
              data-id="b8241de"
              data-element_type="widget"
              data-widget_type="button.default">
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <a
                    className="elementor-button elementor-button-link elementor-size-sm"
                    href="./contact.html">
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">Contact</span>
                    </span>
                  </a>
                </div>
              </div>
            </div> */}
            <div
              className="elementor-element elementor-element-b8241de elementor-align-right elementor-mobile-align-center elementor-widget elementor-widget-button"
              data-id="cart-icon"
              data-element_type="widget"
              data-widget_type="button.default">
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <span
                    className="elementor-button elementor-button-link elementor-size-sm cart-icon"
                    onClick={toggleCartModal}>
                    {/* SVG Code */}
                    <svg
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M7.2998 5H22L20 12H8.37675M21 16H9L7 3H4M4 8H2M5 11H2M6 14H2M10 20C10 20.5523 9.55228 21 9 21C8.44772 21 8 20.5523 8 20C8 19.4477 8.44772 19 9 19C9.55228 19 10 19.4477 10 20ZM21 20C21 20.5523 20.5523 21 20 21C19.4477 21 19 20.5523 19 20C19 19.4477 19.4477 19 20 19C20.5523 19 21 19.4477 21 20Z"
                        stroke="#000000"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CartModal isActive={isCartModalActive} toggleModal={toggleCartModal} />
    </div>
  );
};

// CartModal component
const CartModal = ({ isActive, toggleModal }) => {
  return (
    <>
      <div
        className={`cart-overlay ${isActive ? "active" : ""}`}
        onClick={toggleModal}></div>
      <div className={`cart-modal ${isActive ? "active" : ""}`}>
        <div className="cart-modal-header">
          <span>Cart</span>
          <span className="cart-modal-close" onClick={toggleModal}>
            X
          </span>
        </div>
        <div className="cart-modal-body">
          <div className="cart-item">
            <p>Item 1</p>
            <p>$10.00</p>
          </div>
          <div className="cart-item">
            <p>Item 2</p>
            <p>$20.00</p>
          </div>
          <div className="cart-total">
            <p>Total: $30.00</p>
          </div>
          <button className="checkout-button">Proceed to Checkout</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
