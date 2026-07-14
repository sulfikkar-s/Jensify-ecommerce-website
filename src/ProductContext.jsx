import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ProductContext = createContext();

function ProductProvider({ children }) {

  const navigate=useNavigate()

  const [products, setProducts] = useState([]);
  const [Cartplace, setCartplace] = useState([]);
  const[search,setSearch]=useState("")
  const[searchpro,setSearchpro]=useState([])
  const user = JSON.parse(localStorage.getItem("user"));
  let userId
  if(user){
    userId = user.userId
  }

  useEffect(() => {

    axios
      .get("http://localhost:3001/products")
      .then((res) => setProducts(res.data));

    fetchCart();

  }, []);


   

  const fetchCart = async () => {
    if (!userId) return;

    const res = await axios.get(
      `http://localhost:3001/cart?userId=${userId}`
    );

    setCartplace(res.data);
  };

  useEffect(()=>{
    axios.get('http://localhost:3001/Sheocategory')
    .then((res)=>{
      setSearchpro(res.data)
    })
  },[])

 const filterPro = products.filter((item) =>
  item.title && item.title.toLowerCase().includes(search.toLowerCase())
);


  

 const addProduct = async (product) => {
  

  const user = JSON.parse(localStorage.getItem("user"));
  let userId
  if(user){
    userId = user.userId
  }
  const productId = String(product.id);

  try {

    const res = await axios.get(
      `http://localhost:3001/cart?userId=${userId}&productId=${productId}`
    );

    if (res.data.length > 0) {

      const existing = res.data[0];

      await axios.patch(
        `http://localhost:3001/cart/${existing.id}`,
        {
          quantity: existing.quantity + 1
        }
      );

    } else {

      await axios.post("http://localhost:3001/cart", {
        userId: userId,
        productId: productId,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });

    }

    

    fetchCart();  

  } catch (error) {

    console.log(error);

  }

};

 

  const removeCart = async (id) => {

    await axios.delete(`http://localhost:3001/cart/${id}`);

    fetchCart();

  };


  

  const increaseQty = async (item) => {

    await axios.patch(
      `http://localhost:3001/cart/${item.id}`,
      {
        quantity: item.quantity + 1
      }
    );

    fetchCart();
  };



  const decreaseQty = async (item) => {

    if (item.quantity === 1) {
      removeCart(item.id);
      return;
    }

    await axios.patch(
      `http://localhost:3001/cart/${item.id}`,
      {
        quantity: item.quantity - 1
      }
    );

    fetchCart();
  };




  

  return (
    <ProductContext.Provider
      value={{
        products,
        Cartplace,
        addProduct,
        removeCart,
        increaseQty,
        decreaseQty,
        search,
        setSearch,
        filterPro,
        fetchCart
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;