import { useState } from "react";
import { trackOrder } from "../services/api";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleTrack(event) {
    event.preventDefault();

    if (!orderId.trim()) {
      setError("Please enter an order ID.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setOrder(null);

      const data = await trackOrder(orderId);
      setOrder(data.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const statuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  const currentIndex = order
    ? statuses.indexOf(order.status)
    : -1;

  return (
    <section className="track-page">
      <div className="track-container">
        <div className="track-header">
          <h1>Track Your Order</h1>
          <p>
            Enter your order ID to check your order status.
          </p>
        </div>

        <form className="track-form" onSubmit={handleTrack}>
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter Order ID"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Tracking..." : "Track Order"}
          </button>
        </form>

        {error && (
          <div className="track-error">
            {error}
          </div>
        )}

        {order && (
          <div className="tracking-card">
            <div className="tracking-top">
              <div>
                <span>Order ID</span>
                <strong>
                  #{order._id.slice(-8).toUpperCase()}
                </strong>
              </div>

              <div>
                <span>Total</span>
                <strong>₹{order.totalAmount}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{order.status}</strong>
              </div>
            </div>

            {order.status === "Cancelled" ? (
              <div className="cancelled-order">
                <strong>Order Cancelled</strong>
                <p>
                  This order has been cancelled.
                </p>
              </div>
            ) : (
              <div className="tracking-timeline">
                {statuses.map((status, index) => {
                  const completed = index <= currentIndex;
                  const active = index === currentIndex;

                  return (
                    <div
                      className={
                        completed
                          ? "tracking-step completed"
                          : "tracking-step"
                      }
                      key={status}
                    >
                      <div className="tracking-circle">
                        {completed ? "✓" : index + 1}
                      </div>

                      <div className="tracking-info">
                        <strong>{status}</strong>

                        <span>
                          {active
                            ? "Current status"
                            : completed
                            ? "Completed"
                            : "Pending"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="tracking-products">
              <h2>Order Items</h2>

              {order.products.map((item) => (
                <div
                  className="tracking-product"
                  key={item._id}
                >
                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                  />

                  <div>
                    <strong>
                      {item.product?.name}
                    </strong>

                    <span>
                      Quantity: {item.quantity}
                    </span>
                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrackOrder;
