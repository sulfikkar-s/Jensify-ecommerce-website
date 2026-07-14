import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Addminepage from "../Adminsidebar/Adminpage";
import "./MannageProdcuts.css";

function MannageProducts() {

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  
const GetProducts = async () => {
  try {
    const res = await axios.get("http://localhost:3001/Sheocategory");
    setProducts(res.data);
  } catch (err) {
    toast.error("Failed to fetch products");
  }
};

  useEffect(() => {
    GetProducts();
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

  }, [products, category, sort]);



  
  const deleteProduct = (id) => {

    axios
      .delete(`http://localhost:3001/Sheocategory/${id}`)
      .then(() => {
        toast.success("Product deleted");
        GetProducts();
      })
      .catch(() => toast.error("Delete failed"));
  };



  return (
    <div className="admin-layout">

      <Addminepage />

      <div className="admin-content">

        <h2 className="page-title">Manage Products</h2>

       

        <div className="filter-bar">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
             <option value="all">All Categories</option>
          <option value="men">Men Shoes</option>
          <option value="women">Women Shoes</option>
          <option value="Watch">Watch</option>
          <option value="Perfume">Perfume</option>
          <option value="Tshirt">Tshirt</option>
          <option value="headset">Headset</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="low">Price Low → High</option>
            <option value="high">Price High → Low</option>
          </select>

        </div>



        

        <div className="product-manage">

          {filtered.map((item) => (

            <div key={item.id} className="product-manage-card">

              <div className="product-manage-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="product-deta">
                <h3>{item.title}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Category: {item.category}</p>
              </div>

              <div className="product-actions">

                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(item.id)}
                >
                  Delete
                </button>

                <Link to={`/productsUpadates/${item.id}`}>
                  <button className="edit-btn">
                    Edit
                  </button>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default MannageProducts;