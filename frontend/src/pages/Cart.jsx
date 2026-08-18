import { useEffect, useState } from "react";
import { getCart, updateCartItem, removeFromCart, clearCart } from "../services/api";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  async function loadCart() {
    try {
      setError("");

      const data = await getCart();
      setCart(data.cart);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function handleQuantityChange(productId, quantity) {
    if (quantity < 1) {
      return;
    }

    try {
      setUpdating(true);

      const data = await updateCartItem(productId, quantity);
      setCart(data.cart);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  }

  async function handleRemove(productId) {
    try {
      setUpdating(true);

      const data = await removeFromCart(productId);
      setCart(data.cart);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  }

  async function handleClearCart() {
    try {
      setUpdating(true);

      await clearCart();

      setCart({
        items: [],
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return <div className="status">Loading cart...</div>;
  }

  if (error && !cart) {
    return <div className="status error">{error}</div>;
  }

  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <div className="empty-cart">
          <h1>Your Cart is Empty</h1>
          <p>Add some products to your cart.</p>

          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <h1>Your Shopping Cart</h1>
          <p>{items.length} product(s) in your cart</p>
        </div>

        <button
          className="clear-cart-btn"
          onClick={handleClearCart}
          disabled={updating}
        >
          Clear Cart
        </button>
      </div>

      {error && <div className="cart-error">{error}</div>}

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.product._id}>
              <div className="cart-item-image">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                />
              </div>

              <div className="cart-item-info">
                <h2>{item.product.name}</h2>

                <p>{item.product.description}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      handleQuantityChange(
                        item.product._id,
                        item.quantity - 1
                      )
                    }
                    disabled={updating || item.quantity <= 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      handleQuantityChange(
                        item.product._id,
                        item.quantity + 1
                      )
                    }
                    disabled={
                      updating ||
                      item.quantity >= item.product.stock
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    handleRemove(item.product._id)
                  }
                  disabled={updating}
                >
                  Remove
                </button>
              </div>

              <div className="cart-item-price">
                ₹{item.product.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>₹{total}</strong>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <strong>Free</strong>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
