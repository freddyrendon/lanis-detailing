import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
	const [cartItems, setCartItems] = useState(() => {
		const storedCart = localStorage.getItem("cartItems");
		return storedCart ? JSON.parse(storedCart) : [];
	});
	const [isCartModalOpen, setCartModalOpen] = useState(false);

	useEffect(() => {
		localStorage.setItem("cartItems", JSON.stringify(cartItems));
	}, [cartItems]);

	const addItemToCart = (item) => {
		setCartItems((prevItems) => {
			if (prevItems.find((cartItem) => cartItem.id === item.id)) {
				return prevItems; 
			}
			return [...prevItems, item]; 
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

	return (
		<CartContext.Provider
			value={{
				cartItems,
				addItemToCart,
				removeItemFromCart,
				isCartModalOpen,
				setCartModalOpen,
				removeAllItemsFromCart,
			}}
		>
			{children}
		</CartContext.Provider>
	);
};

export const useCart = () => useContext(CartContext);