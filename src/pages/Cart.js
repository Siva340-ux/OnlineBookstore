import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, loading } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      await removeFromCart(itemId);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleBuyNowWhatsApp = () => {
    const sellerNumber = "94770000000"; // 🔥 CHANGE THIS

    let message = "Hello, I would like to order these books:\n\n";

    cart.items.forEach((item, index) => {
      message += `${index + 1}. ${item.book?.title}
Qty: ${item.quantity}
Price: $${item.book?.price?.toFixed(2)}

`;
    });

    message += `Total: $${cart.total?.toFixed(2)}`;

    const whatsappUrl = `https://wa.me/${sellerNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  if (loading) return <div className="loading-container">Loading cart...</div>;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/books" className="continue-shopping-btn">
          Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-details">
                <Link to={`/books/${item.book?.id}`} className="item-title">
                  {item.book?.title}
                </Link>
                <p>{item.book?.author}</p>
                <p>${item.book?.price?.toFixed(2)}</p>
              </div>

              <div className="item-quantity">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >-</button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >+</button>
              </div>

              <div>
                ${((item.book?.price || 0) * item.quantity).toFixed(2)}
              </div>

              <button onClick={() => handleRemove(item.id)}>🗑️</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row total">
            <span>Total:</span>
            <span>${cart.total?.toFixed(2)}</span>
          </div>

          <button onClick={handleCheckout} className="checkout-btn">
            Proceed to Checkout
          </button>

          <button onClick={handleBuyNowWhatsApp} className="buy-now-cart-btn">
            Buy Now via WhatsApp
          </button>

          <Link to="/books" className="continue-link">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
