import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import './cart.css'

function Cart() {

  const [cartget, setCartget] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));
  let userId;
  if(user){
    userId = user.userId
  }

    
    if (!userId) {
      toast.error("Please login!");
      navigate("/login");
      return;
    }

    fetchCart(userId);

  }, []);

  const fetchCart = (userId) => {

    axios
      .get(`http://localhost:3001/cart?userId=${userId}`)
      .then((res) => setCartget(res.data))
      .catch((err) => console.log(err));

  };

  
  const removeItem = async (id) => {
    const user = JSON.parse(localStorage.getItem("user"));
  let userId;
  if(user){
    userId = user.userId
  }
    await axios.delete(`http://localhost:3001/cart/${id}`);
    fetchCart(userId);
  };



  const increaseQty = async (item) => {

    await axios.patch(`http://localhost:3001/cart/${item.id}`, {
      quantity: item.quantity + 1
    });
    const user = JSON.parse(localStorage.getItem("user"));
  let userId;
  if(user){
    userId = user.userId
  }
    fetchCart(userId);
  };



  const decreaseQty = async (item) => {

    if (item.quantity === 1) {
      removeItem(item.id);
      return;
    }

    await axios.patch(`http://localhost:3001/cart/${item.id}`, {
      quantity: item.quantity - 1
    });
    const user = JSON.parse(localStorage.getItem("user"));
  let userId;
  if(user){
    userId = user.userId
  }
    fetchCart(userId);
  };



  const total = cartget.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );



  if (cartget.length === 0)
    return <h2 style={{ textAlign: "center" }}>Cart is Empty</h2>;



  return (
  <div className="cart-container">

    <h2 className="cart-title">Your Cart</h2>

    {cartget.map((item) => (

      <div className="cart-item" key={item.id}>

        <img src={item.image} alt={item.title} />

        <div className="cart-details">

          <h4>{item.title}</h4>

          <p className="price">₹{item.price}</p>

          <div className="qty-box">

            <button onClick={() => decreaseQty(item)}>−</button>

            <span>{item.quantity}</span>

            <button onClick={() => increaseQty(item)}>+</button>

          </div>

          <button
            className="remove-btn"
            onClick={() => removeItem(item.id)}
          >
            Remove
          </button>
          <button
            className="Buy-btn"
           onClick={() => navigate("/paymentsection")}
          >
            Buy
          </button>


        </div>

      </div>

    ))}

    <div className="cart-total">

      <h3>Total: ₹{total}</h3>

      <button
        className="checkout-btn"
        onClick={() => navigate("/paymentsection")}
      >
        Proceed to Checkout
      </button>

    </div>

  </div>
);
}

export default Cart;