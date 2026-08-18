import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data.products || []);
      } catch (err) {
        setError("Unable to load products.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return <div className="status">Loading products...</div>;
  }

  if (error) {
    return <div className="status error">{error}</div>;
  }

  return (
    <section className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Find the perfect products for you.</p>
      </div>

      {products.length === 0 ? (
        <p className="status">No products available.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <article className="product-card" key={product._id}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-content">
                <span className="product-category">
                  {product.category}
                </span>

                <h2>{product.name}</h2>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-bottom">
                  <span className="product-price">
                    ₹{product.price}
                  </span>

                  <Link
                    to={`/products/${product._id}`}
                    className="view-btn"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;
