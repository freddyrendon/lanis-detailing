import React from "react";
import "../../css/Cart.css";

const Cart = ({ isCartModalActive, toggleCartModal, cartItems = [], removeItemFromCart }) => {
  React.useEffect(() => {
    console.log("Cart props updated:", { isCartModalActive, cartItems });
  }, [isCartModalActive, cartItems]);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  return (
    <div className={`cart-modal ${isCartModalActive ? "active" : ""}`}>
      <button className="cart-modal-close" onClick={toggleCartModal}>X</button>
      <h2 className="cart-title">Shopping Cart</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            <p>{item.name} - ${item.price.toFixed(2)}</p>
            <button onClick={() => removeItemFromCart(item)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <p>Total: ${calculateTotal()}</p>
      </div>
      <button className="checkout-button" onClick={() => alert("Checkout functionality is not yet implemented.")}>
        Checkout
      </button>
    </div>
  );
};

export default Cart;