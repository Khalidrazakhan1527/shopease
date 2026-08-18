import { Link, useLocation } from "react-router-dom";

function PaymentSuccess() {
  const location = useLocation();

  const payment = location.state?.payment;
  const order = location.state?.order;

  return (
    <section className="payment-success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Payment Successful!</h1>

        <p>
          Your order has been confirmed successfully.
        </p>

        {order && (
          <div className="success-details">
            <div>
              <span>Order ID</span>
              <strong>
                #{order.id.slice(-8).toUpperCase()}
              </strong>
            </div>

            <div>
              <span>Payment Status</span>
              <strong>Paid</strong>
            </div>

            <div>
              <span>Order Status</span>
              <strong>{order.status}</strong>
            </div>

            {payment && (
              <div>
                <span>Transaction ID</span>
                <strong>{payment.transactionId}</strong>
              </div>
            )}
          </div>
        )}

        <Link to="/orders" className="view-orders-btn">
          View My Orders
        </Link>
      </div>
    </section>
  );
}

export default PaymentSuccess;
