import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductsBased({ setRole }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Admin - Product List</h2>

      <button className="btn btn-danger mb-4" onClick={logout}>
        Logout
      </button>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow">
              
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.title}
                className="card-img-top p-3"
                style={{ height: "200px", objectFit: "contain" }}
              />

              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{product.title}</h6>
                <p className="card-text fw-bold text-success">
                  ${product.price}
                </p>

                <button className="btn btn-primary mt-auto">
                  View Details
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsBased;