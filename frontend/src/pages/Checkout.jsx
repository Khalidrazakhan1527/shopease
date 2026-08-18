import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, createOrder } from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
  });

  useEffect(() => {
    async function loadCart() {
      try {
        const data = await getCart();

        if (!data.cart?.items?.length) {
          navigate("/cart");
          return;
        }

        setCart(data.cart);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCart();
  }, [navigate]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handlePlaceOrder(event) {
    event.preventDefault();

    try {
      setPlacingOrder(true);
      setError("");

      const products = cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));

      const data = await createOrder(products, form);

      navigate(`/payment/${data.order._id}`);
    } catch (err) {
      setError(err.message);
      setPlacingOrder(false);
    }
  }

  if (loading) {
    return <div className="status">Loading checkout...</div>;
  }

  if (!cart) {
    return null;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <section className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-form-section">
          <h1>Checkout</h1>

          <p className="checkout-subtitle">
            Enter your shipping details
          </p>

          {error && <div className="cart-error">{error}</div>}

          <form onSubmit={handlePlaceOrder}>
            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Address</label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter your complete address"
                rows="4"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>

                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                />
              </div>

              <div className="form-group">
                <label>State</label>

                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Postal Code</label>

                <input
                  type="text"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  placeholder="Postal code"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={placingOrder}
            >
              {placingOrder
                ? "Creating Order..."
                : "Continue to Payment"}
            </button>
          </form>
        </div>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.items.map((item) => (
            <div
              className="checkout-item"
              key={item.product._id}
            >
              <div>
                <strong>{item.product.name}</strong>

                <span>
                  Qty: {item.quantity}
                </span>
              </div>

              <strong>
                ₹{item.product.price * item.quantity}
              </strong>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total</span>

            <strong>₹{total}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
