import React from "react";
import { useCart } from "context/CartContext.jsx";

const ItemButton = ({ item, regClass, inCartClass }) => {
	const { addItemToCart, cartItems, setCartModalOpen } = useCart();

	return (
		<>
			{cartItems.includes(item) ? (
				<button className={`${inCartClass}`}>Booked</button>
			) : (
				<button
					className={`${regClass}`}
					onClick={() => {
						addItemToCart(item);
						setCartModalOpen(true);
					}}>
					Book
				</button>
			)}
		</>
	);
};

export default ItemButton;
