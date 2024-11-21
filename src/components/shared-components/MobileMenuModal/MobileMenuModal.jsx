import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./MobileMenuModal.css";
import { links } from "data/util.js";
import React from "react";

const MobileMenuModal = ({ setMenuOpen }) => {
	const menuLinks = links.map((link) => (
		<li key={link.name} className="menu-link">
			<Link to={link.path} onClick={() => setMenuOpen(false)}>
				{link.name}
			</Link>
		</li>
	));

	return (
		<motion.div
			className="modal-menu-container"
			initial={{ x: "-100%" }}
			animate={{ x: 0 }}
			transition={{ duration: 0.5 }}>
			{menuLinks}
		</motion.div>
	);
};

export default MobileMenuModal;
