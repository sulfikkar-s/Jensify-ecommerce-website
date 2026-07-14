import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Addminepage from "../Adminsidebar/Adminpage";
import "./AddPro.css";

function AddProducts() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  const submite = async (e) => {
    e.preventDefault();

    if (!title || !price || !category || !image) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("file", image);
      formData.append("upload_preset", "Product");

      const cloudRes = await axios.post(
        "https://api.cloudinary.com/v1_1/djvziguli/image/upload",
        formData
      );

      const imageUrl = cloudRes.data.secure_url;

      const newProduct = {
        title,
        price,
        category,
        image: imageUrl,
      };

      await axios.post(
        "http://localhost:3001/Sheocategory",
        newProduct
      );

      toast.success("Product Added Successfully");

      setTitle("");
      setPrice("");
      setCategory("");
      setImage(null);

      setTimeout(() => {
        navigate("/ManageProducts");
      }, 1500);

    } catch (error) {
      console.log(error);
      toast.error("Upload Failed");
    }
  };

  return (
    <div className="admin-layout">

      <Addminepage />

      <div className="admin-content">

        <h2>Add Product</h2>

        <form className="add-form" onSubmit={submite}>

          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <button type="submit">
            Add Product
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProducts;