import React, { useState } from "react";
import "./Pyment.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";

function BuyPage() {

  const navigate = useNavigate();
  const location = useLocation();

  const product = location.state;

  const user = JSON.parse(localStorage.getItem("user"));

  const userId = user?.userId;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD",
  });

  if (!product) {
    return (
      <div className="buy-page">
        <h2>No Product Selected</h2>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const orderData = {

        userId,

        customer: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          payment: form.payment,
        },

        product: {
          id: product.id,
          title: product.title,
          image: product.image,
          price: product.price,
          category: product.category,
          quantity: 1,
        },

        total: Number(product.price),

        status: "Placed",

        date: new Date().toLocaleString(),

      };

      await axios.post(
        "http://localhost:3001/orders",
        orderData
      );

      toast.success("Order Placed Successfully");

      navigate("/BuyProducts");

    } catch (err) {

      toast.error("Order Failed");

      console.log(err);

    }

  };

  return (

    <div className="buy-page">

      <h2 className="checkout-title">
        Secure Checkout
      </h2>

      <div className="checkout-container">

       

        <div className="product-summary">

          <div className="product-image">

            <img
              src={product.image}
              alt={product.title}
            />

          </div>

          <h3>{product.title}</h3>

          <p className="price">
            ₹ {product.price}
          </p>

          <div className="summary-box">

            <div>
              <span>Subtotal</span>
              <span>₹ {product.price}</span>
            </div>

            <div>
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div>
              <span>Tax</span>
              <span>₹ 0</span>
            </div>

            <hr />

            <div className="grand-total">
              <span>Total</span>
              <span>₹ {product.price}</span>
            </div>

          </div>

        </div>

        

        <form
          className="buy-form"
          onSubmit={handleSubmit}
        >

          <h3>Delivery Details</h3>

          <input
            type="text"
            placeholder="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            placeholder="Phone Number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <textarea
            placeholder="Delivery Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <select
            name="payment"
            value={form.payment}
            onChange={handleChange}
          >
            <option value="COD">
              Cash On Delivery
            </option>

            <option value="UPI">
              UPI
            </option>

            <option value="Card">
              Credit / Debit Card
            </option>
          </select>

          <div className="secure-box">

            🔒 Secure Payment <br />

            <small>
              Your payment information is encrypted and secure.
            </small>

          </div>

          <button type="submit">

            Place Order

          </button>

        </form>

      </div>

    </div>

  );

}

export default BuyPage;