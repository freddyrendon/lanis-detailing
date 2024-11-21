import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faFacebook,
	faYoutube,
	faTwitter,
	faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import "./Footer.css";
import { links } from "data/util";

const socialIcons = [
	{ logo: faFacebook, name: "Facebook" },
	{ logo: faYoutube, name: "Youtube" },
	{ logo: faTwitter, name: "Twitter" },
	{ logo: faInstagram, name: "Instagram" },
];

const footerLinks = links.map((link) => (
	<li key={link.name} className="footer-link">
		<Link to={link.path} onClick={() => setMenuOpen(false)}>
			{link.name}
		</Link>
	</li>
));

const Footer = () => {
	return (
		<div className="footer-container">
			<div className="footer-content">
				<div className="footer-image-container">
					<img
						src="/images/logo.svg"
						className="attachment-large size-large wp-image-721"
						alt=""
						sizes="(max-width: 407px) 100vw, 407px"
					/>
				</div>
				<ul className="footer-links">{footerLinks}</ul>
				<div className="footer-social-icons">
					{socialIcons.map((icon, idx) => (
						<Link
							key={idx}
							className="footer-social-icon"
							to={`https://${icon.name.toLowerCase()}.com`}>
							{/* <span className="elementor-screen-only">{icon.name}</span> */}
							<FontAwesomeIcon icon={icon.logo} aria-hidden="true" />
						</Link>
					))}
				</div>
			</div>
		</div>
		// <div className="ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support">
		//   <div
		//     data-elementor-type="wp-post"
		//     data-elementor-id="263"
		//     className="elementor elementor-263"
		//     data-elementor-post-type="elementskit_template">
		//     <div
		//       className="elementor-element elementor-element-46c2cf1 e-flex e-con-boxed e-con e-parent"
		//       data-id="46c2cf1"
		//       data-element_type="container"
		//       data-settings='{"background_background":"classic","content_width":"boxed"}'
		//       data-core-v316-plus="true">
		//       <div className="e-con-inner">
		//         <div
		//           className="elementor-element elementor-element-f9d915b e-con-full e-flex e-con e-child"
		//           data-id="f9d915b"
		//           data-element_type="container"
		//           data-settings='{"content_width":"full"}'>
		//           <div
		//             className="elementor-element elementor-element-7c7a718 elementor-widget elementor-widget-image"
		//             data-id="7c7a718"
		//             data-element_type="widget"
		//             data-widget_type="image.default">
		//             <div className="elementor-widget-container">
		//               <img
		//                 width="407"
		//                 height="61"
		//                 src="/images/logo.svg"
		//                 className="attachment-large size-large wp-image-721"
		//                 alt=""
		//                 sizes="(max-width: 407px) 100vw, 407px"
		//               />
		//             </div>
		//           </div>

		//           <div
		//             className="elementor-element elementor-element-93c5ad6 elementor-shape-circle e-grid-align-left e-grid-align-mobile-center elementor-grid-0 elementor-widget elementor-widget-social-icons"
		//             data-id="93c5ad6"
		//             data-element_type="widget"
		//             data-widget_type="social-icons.default">
		//             <div className="elementor-widget-container">
		//               <div className="elementor-social-icons-wrapper elementor-grid">
		//                 {socialIcons.map((icon, idx) => (
		//                   <span className="elementor-grid-item" key={idx}>
		//                     <a
		//                       className="elementor-icon elementor-social-icon elementor-social-icon-instagram elementor-animation-float elementor-repeater-item-0878103"
		//                       href={`https://${icon.name.toLowerCase()}.com`}
		//                       target="_blank"
		//                       rel="noopener noreferrer">
		//                       <span className="elementor-screen-only">
		//                         {icon.name}
		//                       </span>
		//                       <FontAwesomeIcon
		//                         icon={icon.logo}
		//                         aria-hidden="true"
		//                       />
		//                     </a>
		//                   </span>
		//                 ))}
		//               </div>
		//             </div>
		//           </div>
		//         </div>

		//         <div
		//           className="elementor-element elementor-element-bf5f6ee e-con-full e-flex e-con e-child"
		//           data-id="bf5f6ee"
		//           data-element_type="container"
		//           data-settings='{"content_width":"full"}'></div>

		//         <div
		//           className="elementor-element elementor-element-ff0d2eb e-con-full e-flex e-con e-child"
		//           data-id="ff0d2eb"
		//           data-element_type="container"
		//           data-settings='{"content_width":"full"}'>
		//           <div
		//             className="elementor-element elementor-element-4f95f7b elementor-widget elementor-widget-heading"
		//             data-id="4f95f7b"
		//             data-element_type="widget"
		//             data-widget_type="heading.default">
		//             <div className="elementor-widget-container">
		//               <h3 className="elementor-heading-title elementor-size-default">
		//                 Quick Links
		//               </h3>
		//             </div>
		//           </div>
		//           <div
		//             className="elementor-element elementor-element-e34c6aa elementor-widget__width-initial elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"
		//             data-id="e34c6aa"
		//             data-element_type="widget"
		//             data-widget_type="icon-list.default">
		//             <div className="elementor-widget-container">
		//               <ul className="elementor-icon-list-items">
		//                 {links.map((link, idx) => (
		//                   <li className="elementor-icon-list-item" key={idx}>
		//                     <Link to={link.href} className="elementor-icon-list-link">
		//                       <span className="elementor-icon-list-icon">
		//                         <FontAwesomeIcon
		//                           icon={faChevronRight}
		//                           aria-hidden="true"
		//                           className="chevron-right-icon"
		//                         />
		//                       </span>
		//                       <span className="elementor-icon-list-text">
		//                         {link.name}
		//                       </span>
		//                     </Link>
		//                   </li>
		//                 ))}
		//               </ul>
		//             </div>
		//           </div>
		//         </div>
		//       </div>
		//     </div>
		//   </div>
		// </div>
	);
};

export default Footer;
