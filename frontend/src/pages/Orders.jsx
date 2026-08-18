import { useEffect, useState } from "react";
import { getMyOrders, cancelOrder } from "../services/api";
import { Link } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const [cancelOrderId, setCancelOrderId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [customReason, setCustomReason] = useState("");

  async function loadOrders() {
    try {
      setError("");

      const data = await getMyOrders();
      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  function openCancelModal(orderId) {
    setCancelOrderId(orderId);
    setCancelReason("");
    setCustomReason("");
    setError("");
  }

  function closeCancelModal() {
    if (cancellingId) return;

    setCancelOrderId(null);
    setCancelReason("");
    setCustomReason("");
  }

  async function handleCancelOrder() {
    if (!cancelOrderId) return;

    const finalReason =
      cancelReason === "Other"
        ? customReason.trim()
        : cancelReason;

    if (!finalReason) {
      setError("Please select a cancellation reason.");
      return;
    }

    try {
      setCancellingId(cancelOrderId);
      setError("");

      const data = await cancelOrder(
        cancelOrderId,
        finalReason
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === cancelOrderId
            ? {
                ...order,
                status: data.order.status,
                cancellationReason:
                  data.order.cancellationReason ||
                  finalReason,
              }
            : order
        )
      );

      setCancelOrderId(null);
      setCancelReason("");
      setCustomReason("");
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  }

  if (loading) {
    return <div className="status">Loading orders...</div>;
  }

  if (error && orders.length === 0) {
    return (
      <section className="orders-page">
        <div className="orders-message error">
          {error}
        </div>
      </section>
    );
  }

  if (orders.length === 0) {
    return (
      <section className="orders-page">
        <div className="orders-header">
          <h1>My Orders</h1>
          <p>Your orders will appear here.</p>
        </div>

        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet.</p>

          <Link
            to="/products"
            className="continue-shopping"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track and manage your orders.</p>
      </div>

      {error && (
        <div className="orders-message error">
          {error}
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-top">
              <div>
                <span className="order-label">
                  Order ID
                </span>

                <strong>
                  #{order._id.slice(-8).toUpperCase()}
                </strong>
              </div>

              <div>
                <span className="order-label">
                  Status
                </span>

                <span
                  className={`order-status ${order.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {order.status}
                </span>
              </div>

              <div>
                <span className="order-label">
                  Total
                </span>

                <strong>
                  ₹{order.totalAmount}
                </strong>
              </div>
            </div>

            {order.status === "Cancelled" &&
              order.cancellationReason && (
                <div className="cancellation-reason">
                  <strong>
                    Cancellation Reason
                  </strong>

                  <p>
                    {order.cancellationReason}
                  </p>
                </div>
              )}

            <div className="order-products">
              {order.products.map((item) => (
                <div
                  className="order-product"
                  key={
                    item.product?._id || item._id
                  }
                >
                  <div className="order-product-image">
                    <img
                      src={item.product?.image}
                      alt={
                        item.product?.name ||
                        "Product"
                      }
                    />
                  </div>

                  <div className="order-product-info">
                    <h3>
                      {item.product?.name ||
                        "Product"}
                    </h3>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                    <p>
                      Price: ₹{item.price}
                    </p>
                  </div>

                  <strong>
                    ₹
                    {item.price *
                      item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <span>
                Ordered on{" "}
                {new Date(
                  order.createdAt
                ).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </span>

              <span>
                Shipping to:{" "}
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.state}
              </span>

              {order.status === "Pending" && (
                <button
                  type="button"
                  className="cancel-order-btn"
                  onClick={() =>
                    openCancelModal(order._id)
                  }
                  disabled={
                    cancellingId === order._id
                  }
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {cancelOrderId && (
        <div
          className="cancel-modal-overlay"
          onClick={closeCancelModal}
        >
          <div
            className="cancel-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="cancel-modal-header">
              <div>
                <h2>Cancel Order</h2>
                <p>
                  Please tell us why you want to
                  cancel this order.
                </p>
              </div>

              <button
                type="button"
                className="cancel-modal-close"
                onClick={closeCancelModal}
                disabled={Boolean(cancellingId)}
              >
                ×
              </button>
            </div>

            <label className="cancel-reason-label">
              Cancellation Reason
            </label>

            <select
              className="cancel-reason-select"
              value={cancelReason}
              onChange={(event) =>
                setCancelReason(
                  event.target.value
                )
              }
              disabled={Boolean(cancellingId)}
            >
              <option value="">
                Select a reason
              </option>

              <option value="Changed my mind">
                Changed my mind
              </option>

              <option value="Found a better price">
                Found a better price
              </option>

              <option value="Ordered by mistake">
                Ordered by mistake
              </option>

              <option value="Delivery taking too long">
                Delivery taking too long
              </option>

              <option value="Product no longer required">
                Product no longer required
              </option>

              <option value="Other">
                Other
              </option>
            </select>

            {cancelReason === "Other" && (
              <textarea
                className="cancel-custom-reason"
                value={customReason}
                onChange={(event) =>
                  setCustomReason(
                    event.target.value
                  )
                }
                placeholder="Enter your reason..."
                rows="4"
                disabled={Boolean(cancellingId)}
              />
            )}

            <div className="cancel-modal-actions">
              <button
                type="button"
                className="cancel-modal-secondary"
                onClick={closeCancelModal}
                disabled={Boolean(cancellingId)}
              >
                Keep Order
              </button>

              <button
                type="button"
                className="cancel-modal-danger"
                onClick={handleCancelOrder}
                disabled={
                  Boolean(cancellingId) ||
                  !cancelReason ||
                  (cancelReason === "Other" &&
                    !customReason.trim())
                }
              >
                {cancellingId
                  ? "Cancelling..."
                  : "Confirm Cancellation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Orders;
