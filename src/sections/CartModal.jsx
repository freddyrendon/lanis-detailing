import { motion } from "framer-motion";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./CartModal.css";

const CartModal = ({
	setCartModalOpen,
	cartItems = [],
	removeItemFromCart,
	removeAllItemsFromCart,
}) => {
	const calculateTotal = () => {
		return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
	};

	const isCartEmpty = cartItems.length === 0;
	const navigate = useNavigate();

	const handleCheckout = () => {
		setCartModalOpen(false); // Close the modal
		navigate("/bookings"); // Navigate to bookings page
	};

	return (
		<motion.div
			className="modal-menu-container cart-container"
			initial={{ x: "-100%" }}
			animate={{ x: 0 }}
			transition={{ duration: 0.5 }}>
			<div className="cart-header-container">
				<div className="cart-header">
					<h2 className="cart-title">Booking Details</h2>
					{!isCartEmpty && (
						<button
							className="remove-all-btn"
							aria-label="remove all button"
							onClick={removeAllItemsFromCart}>
							Remove All
						</button>
					)}
				</div>

				{!isCartEmpty ? (
					<ul className="cart-items">
						{cartItems.map((item, idx) => (
							<li key={idx} className="cart-item">
								<div className="item-details">
									<p className="item-title">{item.title}</p>
									<p className="item-price">${item.price.toFixed(2)}</p>
								</div>
								<button
									className="remove-item-btn"
									onClick={() => removeItemFromCart(item)}
									aria-label="remove item button">
									Remove
								</button>
							</li>
						))}
					</ul>
				) : (
					<div className="empty-cart">
						<div className="cart-icon">
							<svg
								width="24px"
								height="24px"
								viewBox="0 0 24 20"
								fill="none"
								xmlns="http://www.w3.org/2000/svg">
								<path
									d="M7.2998 5H22L20 12H8.37675M21 16H9L7 3H4M4 8H2M5 11H2M6 14H2M10 20C10 20.5523 9.55228 21 9 21C8.44772 21 8 20.5523 8 20C8 19.4477 8.44772 19 9 19C9.55228 19 10 19.4477 10 20ZM21 20C21 20.5523 20.5523 21 20 21C19.4477 21 19 20.5523 19 20C19 19.4477 19.4477 19 20 19C20.5523 19 21 19.4477 21 20Z"
									stroke="#000000"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</div>
						<p>Your cart is currently empty </p>
						<p>Please add a service to proceed</p>
					</div>
				)}
			</div>

			<div className="cart-bottom-container">
				<div className="cart-total-section">
					<p className="subtotal-text">Subtotal:</p>
					<p className="subtotal-amount">${calculateTotal()}</p>
				</div>
				{!isCartEmpty && (
					<button
						aria-label="checkout button"
						className="checkout-button"
						onClick={() => handleCheckout()}>
						Next
						<i className="fa-solid fa-arrow-right-long"></i>
					</button>
				)}
			</div>
		</motion.div>
	);
};

export default CartModal;
