import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (!user || user.role !== "admin") {
      navigate("/");
      return;
    }

    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data.products || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [navigate]);

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <section className="admin-page">
      <div className="admin-container">

        <div className="admin-header">
          <div>
            <span className="admin-label">
              ADMIN PANEL
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Manage your ShopEase store from one place.
            </p>
          </div>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Total Stock</span>
            <strong>{totalStock}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Admin</span>
            <strong>Active</strong>
          </div>

        </div>

        <div className="admin-section">

          <div className="admin-section-header">
            <div>
              <h2>Products</h2>
              <p>Manage products in your store.</p>
            </div>

            <button
              className="admin-add-btn"
              onClick={() =>
                alert("Add Product coming next")
              }
            >
              + Add Product
            </button>
          </div>

          {loading ? (
            <div className="status">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="admin-empty">
              <h3>No products found</h3>
              <p>Add your first product to the store.</p>
            </div>
          ) : (
            <div className="admin-products">

              {products.map((product) => (
                <div
                  className="admin-product-row"
                  key={product._id}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="admin-product-info">
                    <h3>{product.name}</h3>

                    <span>
                      {product.category}
                    </span>
                  </div>

                  <strong>
                    ₹{product.price}
                  </strong>

                  <span className="admin-stock">
                    Stock: {product.stock}
                  </span>

                  <div className="admin-actions">
                    <button
                      onClick={() =>
                        alert(
                          `Edit ${product.name} coming next`
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() =>
                        alert(
                          `Delete ${product.name} coming next`
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;
