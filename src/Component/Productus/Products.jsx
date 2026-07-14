import React, { useContext } from "react";
import { ProductContext } from "../../ProductContext.JSX";
import './Products.css'
import { useNavigate } from "react-router-dom";

function Products() {

  const { products } = useContext(ProductContext);
   const navigate=useNavigate();

 

  return (
    <>
    <p className="cate">Categorys</p>
    <div className="products-container">
      
  {products.length === 0 ? (
    <h2>No Products Found</h2>
  ) : (
    products.map((item) => (
      <div className="product-back" key={item.id} onClick={() => navigate(`/sheocategory/${item.category}`)}> 
        
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3> 
      </div>
    ))
  )}
</div>
</>
  );
}

export default Products;