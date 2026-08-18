import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPayment, clearCart } from "../services/api";

function Payment() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("CARD");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePayment(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (paymentMethod === "CARD") {
        if (cardNumber.length < 12) {
          throw new Error("Please enter a valid card number");
        }

        if (!expiry) {
          throw new Error("Please enter card expiry");
        }

        if (cvv.length < 3) {
          throw new Error("Please enter a valid CVV");
        }
      }

      const data = await createPayment(
        orderId,
        paymentMethod
      );

      await clearCart();

      navigate("/payment-success", {
        state: {
          payment: data.payment,
          order: data.order,
        },
      });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <section className="payment-page">
      <div className="payment-card">
        <h1>Payment</h1>

        <p className="payment-subtitle">
          Complete your test payment
        </p>

        {error && (
          <div className="cart-error">
            {error}
          </div>
        )}

        <div className="payment-methods">
          <button
            type="button"
            className={
              paymentMethod === "CARD"
                ? "payment-method active"
                : "payment-method"
            }
            onClick={() => setPaymentMethod("CARD")}
          >
            💳 Card
          </button>

          <button
            type="button"
            className={
              paymentMethod === "UPI"
                ? "payment-method active"
                : "payment-method"
            }
            onClick={() => setPaymentMethod("UPI")}
          >
            📱 UPI
          </button>

          <button
            type="button"
            className={
              paymentMethod === "COD"
                ? "payment-method active"
                : "payment-method"
            }
            onClick={() => setPaymentMethod("COD")}
          >
            💵 COD
          </button>
        </div>

        <form onSubmit={handlePayment}>
          {paymentMethod === "CARD" && (
            <>
              <div className="form-group">
                <label>Card Number</label>

                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(e.target.value)
                  }
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry</label>

                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) =>
                      setExpiry(e.target.value)
                    }
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>CVV</label>

                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) =>
                      setCvv(e.target.value)
                    }
                    placeholder="123"
                    maxLength="4"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {paymentMethod === "UPI" && (
            <div className="form-group">
              <label>UPI ID</label>

              <input
                type="text"
                placeholder="example@upi"
                required
              />
            </div>
          )}

          {paymentMethod === "COD" && (
            <div className="cod-info">
              <strong>Cash on Delivery</strong>

              <p>
                You will pay when your order is delivered.
              </p>
            </div>
          )}

          <button
            type="submit"
            className="pay-btn"
            disabled={loading}
          >
            {loading
              ? "Processing Payment..."
              : "Pay & Confirm Order"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Payment;
