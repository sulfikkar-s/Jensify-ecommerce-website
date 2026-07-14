import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BuyPro.css";

function BuyProducts() {

  const [buyProducts, setBuyProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    axios
      .get(`http://localhost:3001/orders?userId=${user.userId}`)
      .then((res) => setBuyProducts(res.data))
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="Sheo-page">

      <h2 className="page-title">
        Purchased Products
      </h2>

      <div className="product-container">

        {buyProducts.length === 0 ? (

          <h2 className="empty">
            No Purchased Products
          </h2>

        ) : (

          buyProducts.map((order) => (

            <div
              className="sheo-pro"
              key={order.id}
              onClick={() => navigate(`/product/${order.product.id}`)}
            >

              <img
                src={order.product.image}
                alt={order.product.title}
              />

              <h2>{order.product.title}</h2>

              <p className="price">
                ₹{order.product.price}
              </p>

              <p className="category">
                {order.product.category}
              </p>

              <p className="success">
                ✓ Successfully Purchased
              </p>

            </div>

          ))

        )}

      </div>

    </div>

  );
}

export default BuyProducts;