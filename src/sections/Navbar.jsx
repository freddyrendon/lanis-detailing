import React, { useState } from "react";
import { Link } from "react-router-dom";
import CartModal from "./CartModal";
import { useCart } from "context/CartContext";
import ModalWrapper from "components/shared-components/ModalWrapper/ModalWrapper";
import MobileMenuModal from "components/shared-components/MobileMenuModal/MobileMenuModal";
import "./Navbar.css";
import { links } from "data/util";

const Navbar = () => {
	const {
		cartItems,
		isCartModalOpen,
		setCartModalOpen,
		removeItemFromCart,
		removeAllItemsFromCart,
	} = useCart();

	const [isMenuOpen, setMenuOpen] = useState(false);

	const navLinks = links.map((link) => (
		<li key={link.name} className="navbar-link">
			<Link to={link.path} onClick={() => setMenuOpen(false)}>
				{link.name}
			</Link>
		</li>
	));
	return (
		<nav className="section-container">
			<div className="section-wrapper just-between-items-center boo">
				<div className="logo-container">
					<Link to="/">
						<div>
							<img src="/images/logo.svg" />
						</div>
					</Link>
				</div>

				<div className="navbar-right">
					<div className="nav-menu-container">
						<ul className="navbar-link-container">{navLinks}</ul>

						<a className="hamburger-menu" onClick={() => setMenuOpen(true)}>
							<span className="hamburger-icon"></span>
							<span className="hamburger-icon"></span>
							<span className="hamburger-icon"></span>
						</a>
					</div>

					<div className="cart-icon-container">
						<a className="cart-icon" onClick={() => setCartModalOpen(true)}>
							<span className="cart-count">{cartItems.length}</span>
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
						</a>
					</div>
				</div>
			</div>

			<ModalWrapper isOpen={isMenuOpen} onCloseClick={() => setMenuOpen(false)}>
				<MobileMenuModal setMenuOpen={setMenuOpen} />
			</ModalWrapper>
			<ModalWrapper
				isOpen={isCartModalOpen}
				onCloseClick={() => setCartModalOpen(false)}>
				<CartModal
					setCartModalOpen={setCartModalOpen}
					cartItems={cartItems}
					removeItemFromCart={removeItemFromCart}
					removeAllItemsFromCart={removeAllItemsFromCart}
				/>
			</ModalWrapper>
		</nav>
	);
};

export default Navbar;
