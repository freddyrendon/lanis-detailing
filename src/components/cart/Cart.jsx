import React from "react";
import "../../css/Cart.css";

const Cart = ({
	isCartModalActive,
	toggleCartModal,
	cartItems = [],
	removeItemFromCart,
	removeAllItemsFromCart,
}) => {
	const calculateTotal = () => {
		return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
	};

	return (
		<div className={`cart-modal ${isCartModalActive ? "active" : ""}`}>
			<a className="cart-modal-close" onClick={toggleCartModal}>
				X
			</a>
			<div className="cart-header">
				<h2 className="cart-title">Booking Details</h2>
				{cartItems.length > 0 && (
					<a className="remove-all-link" onClick={removeAllItemsFromCart}>
						Remove All
					</a>
				)}
			</div>
			<ul className="cart-items">
				{cartItems.map((item, idx) => (
					<li key={idx} className="cart-item">
						<p className="item-title">{item.title}</p>
						<div className="item-details">
							<p className="item-price">${item.price.toFixed(2)}</p>
							<a
								className="remove-link"
								onClick={() => removeItemFromCart(item)}>
								Remove
							</a>
						</div>
					</li>
				))}
			</ul>
			<hr className="cart-divider" />
			<div className="cart-total-section">
				<p className="subtotal-text">Subtotal:</p>
				<p className="subtotal-amount">${calculateTotal()}</p>
			</div>
			<a
				className="checkout-button elementor-align-center"
				onClick={() => alert("Checkout functionality is not yet implemented.")}>
				Checkout
			</a>
		</div>
	);
};

export default Cart;
