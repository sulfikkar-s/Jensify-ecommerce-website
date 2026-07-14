import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "./Collection.css";
import { ProductContext } from "../../ProductContext.JSX";
import { useNavigate } from "react-router-dom";

export default function Collection() {
  const navigate=useNavigate()
  
    const { Cartplace, addProduct, removeCart, decreaseQty, increaseQty } = useContext(ProductContext)

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:3001/Sheocategory")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data);
      });

  }, []);




  useEffect(() => {

    let data = [...products];

    if (category !== "all") {
      data = data.filter((item) => item.category === category);
    }


    if (sort === "low") {
      data.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      data.sort((a, b) => b.price - a.price);
    }

    setFiltered(data);

  }, [category, sort, products]);




  return (

    <div className="collection">

      <h1>Store</h1>


      

      <div className="filters">

        <select onChange={(e) => setCategory(e.target.value)}>

          <option value="all">All Categories</option>
          <option value="men">Men Shoes</option>
          <option value="women">Women Shoes</option>
          <option value="Watch">Watch</option>
          <option value="Perfume">Perfume</option>
          <option value="Tshirt">Tshirt</option>
          <option value="headset">Headset</option>

        </select>


        <select onChange={(e) => setSort(e.target.value)}>

          <option value="">Sort Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>

        </select>

      </div>


      

      <div className="collection-container">

        {filtered.map((item) => (

 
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
        addProduct(item);      
      }}
    >
      Add Cart
    </button>

  </div>

        ))}

      </div>

    </div>

  );
}