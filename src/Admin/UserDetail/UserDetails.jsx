import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "./UserDetails.css";

function UserDetails() {

  const { id } = useParams();

  const [userdetail, setUserdetail] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    
    axios.get(`http://localhost:3001/user/${id}`)
      .then(res => setUserdetail(res.data))
      .catch(err => console.log(err));

    
    axios.get("http://localhost:3001/orders")
      .then(res => {

        const userOrders = res.data.filter(
          order => order.userId === id
        );

        setOrders(userOrders);

      })
      .catch(err => console.log(err));

  }, [id]);

  if (!userdetail) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (

    <div className="user-details-page">

    

      <div className="user-info">

        <h2>{userdetail.name}</h2>

        <p>{userdetail.email}</p>

      </div>


     

      <h3 className="order-title">Orders</h3>


      {orders.length === 0 && (
        <p className="no-order">No orders found</p>
      )}


      {orders.map((order) => (

        <div className="order-card" key={order.id}>

          <div className="order-header">

            <h4>Order ID: {order.id}</h4>

            <p className="address">
              <b>Address:</b> {order.customer.address}
            </p>

          </div>


          

          <div className="product-grid">

            <div className="product-card">

              <img
                src={order.product.image}
                alt={order.product.title}
              />

              <h4>{order.product.title}</h4>

              <p className="order-date">
                <b>Date:</b> {order.date}
              </p>

              <p className="price">
                ₹{order.product.price}
              </p>

            </div>

          </div>


        

          <div className="order-total">

            Total: ₹{order.total}

          </div>

        </div>

      ))}

    </div>

  );

}

export default UserDetails;