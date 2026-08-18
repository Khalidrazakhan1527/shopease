import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProduct, addToCart } from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProduct(id);
        setProduct(data.product);
      } catch (err) {
        setError("Unable to load product.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleAddToCart() {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setAdding(true);
      setMessage("");
      setError("");

      await addToCart(product._id, 1);

      setMessage("Product added to cart successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  }

  if (loading) {
    return <div className="status">Loading product...</div>;
  }

  if (error && !product) {
    return <div className="status error">{error}</div>;
  }

  if (!product) {
    return <div className="status">Product not found.</div>;
  }

  return (
    <section className="product-details">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-content">
        <span className="product-category">
          {product.category}
        </span>

        <h1>{product.name}</h1>

        <p className="details-description">
          {product.description}
        </p>

        <div className="details-price">
          ₹{product.price}
        </div>

        <p className="stock">
          {product.stock > 0
            ? `${product.stock} items available`
            : "Out of stock"}
        </p>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="cart-error">{error}</p>}

        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
          disabled={adding || product.stock < 1}
        >
          {adding ? "Adding..." : "Add to Cart"}
        </button>

        <br />

        <Link to="/products" className="back-btn">
          ← Back to Products
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;
