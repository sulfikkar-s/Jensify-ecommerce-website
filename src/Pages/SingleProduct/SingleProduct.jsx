import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./SingleProduct.css";
import { ProductContext } from "../../ProductContext.JSX";
import { toast } from "react-toastify";

function SingleProduct() {

  const { addProduct } = useContext(ProductContext);

  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const[relat,setRelate]=useState([])

 useEffect(() => {

  axios
    .get(`http://localhost:3001/Sheocategory/${id}`)
    .then((res) => {

      setProduct(res.data);

      axios
        .get(`http://localhost:3001/Sheocategory?category=${res.data.category}`)
        .then((rel) => {
          setRelate(rel.data);
        });

    })
    .catch((err) => console.log(err));

}, [id]);
useEffect(() => {
  window.scrollTo(0, 0);
}, [id]);

  const proadd = () => {

    const isLogin = JSON.parse(localStorage.getItem("user"));

    if (!isLogin) {
      toast.error("Please login !");
      navigate("/login");
      return;
    }

    addProduct(product);

    toast.success("Added to cart");

  };

  if (!product) return <h2>Loading...</h2>;

  return (
  <div>

    <div className="singleContainer">

      <div className="singlepro">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-details">
        <h1>{product.title}</h1>
        <p className="price">₹{product.price}</p>
        <p className="category">{product.category}</p>

        <button
          className="buy-btn"
          onClick={() => navigate("/paymentsection", { state: product })}
        >
          Buy Now
        </button>

        <button className="buy-btn" onClick={proadd}>
          Add Cart
        </button>
      </div>

    </div>

  <h2 className="prohed">Related Products</h2>
    <div className="related-products">

    

      {relat.map((item) => (
        <div key={item.id} onClick={() => navigate(`/product/${item.id}`)} className="related-back">
          <img src={item.image} alt={item.title} />
          <h4>{item.title}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}

    </div>

  </div>
);
}

export default SingleProduct;