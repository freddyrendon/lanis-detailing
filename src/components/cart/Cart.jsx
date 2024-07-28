import React from "react";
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
				<button
					onClick={() =>
						alert("Checkout functionality is not yet implemented.")
					}>
					Checkout
				</button>
			</div>
		</div>
	);
};

export default Cart;
