import React from "react";
import { useNavigate } from 'react-router-dom';
import "../../css/Cart.css";

const Cart = ({
	isCartModalActive,
	toggleCartModal,
	cartItems = [], // Default value here
	removeItemFromCart,
}) => {
	const calculateTotal = () => {
		return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
	};

	const navigate = useNavigate();

	const handleCheckout = () => {
		if (cartItems.length === 0) {
			alert("Your cart is empty. Please add items to proceed.");
			return;
		}
		toggleCartModal(); // Close the modal
		navigate('/bookings'); // Navigate to bookings page
	};

	return (
		<div className={`cart-modal ${isCartModalActive ? "active" : ""}`}>
			<a className="cart-modal-close" onClick={toggleCartModal}>
				X
			</a>
			<h3 className="cart-title">Shopping Cart</h3>
			<ul>
				{cartItems.map((item, idx) => (
					<li key={idx} className="cart-item">
						<p>
							{item.title} - ${item.price.toFixed(2)}
						</p>
						<a className="remove-link" onClick={() => removeItemFromCart(item)}>
							Remove
						</a>
					</li>
				))}
			</ul>
			<div className="cart-total">
				<p>Total: ${calculateTotal()}</p>
				<button onClick={handleCheckout}>
					Checkout
				</button>
			</div>
		</div>
	);
};

export default Cart;
