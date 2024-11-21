import React, { createContext, useState, useContext } from "react";

// Create a Context for the cart
const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
	const [cartItems, setCartItems] = useState([]);
	const [isCartModalOpen, setCartModalOpen] = useState(false);

	// const addItemToCart = (item) => {
	// 	setCartItems((prevItems) => [...prevItems, item]);
	// };

	const addItemToCart = (item) => {
		setCartItems((prevItems) => {
			// Check if the item already exists in the cart
			if (prevItems.find((cartItem) => cartItem.id === item.id)) {
				return prevItems; // Return the previous items if item is already in the cart
			}
			return [...prevItems, item]; // Add item if it does not exist in the cart
		});
	};

	const removeItemFromCart = (itemToRemove) => {
		setCartItems((prevItems) =>
			prevItems.filter((item) => item.id !== itemToRemove.id)
		);
	};

	const removeAllItemsFromCart = () => {
		setCartItems([]);
	};

	// const toggleCartModal = () => {
	// 	setCartModalOpen((prev) => !prev);
	// };

	return (
		<CartContext.Provider
			value={{
				cartItems,
				addItemToCart,
				removeItemFromCart,
				isCartModalOpen,
				// toggleCartModal,
				setCartModalOpen,
				removeAllItemsFromCart,
			}}>
			{children}
		</CartContext.Provider>
	);
};

// Custom hook to use cart context
export const useCart = () => useContext(CartContext);
