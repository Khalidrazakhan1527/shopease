import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCart } from "../services/api";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  const [cartCount, setCartCount] = useState(0);

  async function loadCartCount() {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const data = await getCart();

      const count = (data.cart?.items || []).reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(count);
    } catch {
      setCartCount(0);
    }
  }

  useEffect(() => {
    const loggedIn = Boolean(localStorage.getItem("token"));

    setIsLoggedIn(loggedIn);
    loadCartCount();
  }, [location.pathname]);

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCartCount(0);
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          ShopEase
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/cart" className="cart-link" aria-label="Shopping Cart">
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 4H5L7.4 15.2C7.6 16.2 8.5 17 9.5 17H18.5C19.5 17 20.4 16.3 20.7 15.3L22 9H6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="9.5"
                cy="20"
                r="1.2"
                fill="currentColor"
              />
              <circle
                cx="18"
                cy="20"
                r="1.2"
                fill="currentColor"
              />
            </svg>

            {isLoggedIn && cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/track-order">
            Track Order
          </Link>
        </div>

        <div className="nav-actions">
          {isLoggedIn ? (
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="login-btn"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="register-btn"
              >
                Register
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
