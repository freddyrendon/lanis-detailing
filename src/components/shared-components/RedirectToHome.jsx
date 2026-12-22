import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "context/CartContext";

const RedirectToHome = (props) => {
	const { cartItems } = useCart();
	const navigate = useNavigate();

	useEffect(() => {
		if (cartItems.length === 0) {
			navigate("/");
		}
	}, [cartItems, navigate]);

	return props.children;
};

export default RedirectToHome;
