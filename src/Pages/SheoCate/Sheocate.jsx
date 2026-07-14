import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../../ProductContext.JSX";
import './Sheocate.css'

function Sheocate() {

  const [sheopage, setSheoppage] = useState([]);
  
  const { id } = useParams();
  const navigate = useNavigate();

  const { addProduct } = useContext(ProductContext)

  useEffect(() => {
    axios
      .get("http://localhost:3001/Sheocategory?category=" + id)
      .then((res) => {
        setSheoppage(res.data);
      })
      .catch((err) => console.log(err));


  }, [id]);


  const AddCart = (product) => {
    addProduct(product)
  };

  return (
    <div className="Sheo-page">

      {sheopage.map((item) => (

  <div
  
    className="sheo-pro"
    key={item.id}
    onClick={() => navigate(`/product/${item.id}`)}
  >

    <img src={item.image} alt={item.title} />

    <h2>{item.title}</h2>

    <p className="price">₹{item.price} <span className="old">₹{item.oldPrice}</span></p>

    <p className="category">{item.category}</p>

    <p >⭐{item.rating}</p>

    <button
      onClick={(e) => {
        e.stopPropagation();   
        AddCart(item);      
      }}
    >
      Add Cart
    </button>

  </div>

))}

    </div>
  );
}

export default Sheocate;
