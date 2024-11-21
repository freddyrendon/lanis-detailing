import { useRef } from "react";
import { RemoveScroll } from "react-remove-scroll";
import { motion } from "framer-motion";
import "./ModalWrapper.css";
import React from "react";
React;
const ModalWrapper = ({ children, isOpen, onCloseClick }) => {
	const backgroundDivRef = useRef();

	if (!isOpen) {
		return null;
	}

	return (
		<RemoveScroll>
			<div
				ref={backgroundDivRef}
				className="modal-container"
				onClick={(e) => {
					if (e.target === backgroundDivRef.current) {
						onCloseClick();
					}
				}}>
				<motion.button
					className="modal-close-button"
					onClick={onCloseClick}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5, duration: 0.5 }}
					aria-label="Close menu">
					<i className="fa-solid fa-xmark"></i>
				</motion.button>
				{children}
			</div>
		</RemoveScroll>
	);
};

export default ModalWrapper;
