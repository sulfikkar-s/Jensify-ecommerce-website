import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Addminepage from "../Adminsidebar/Adminpage";
import "./Updatepro.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3001/Sheocategory/${id}`)
      .then((res) => {
        if (!res.data) {
          toast.error("Product not found");
          navigate("/ManageProducts");
          return;
        }

        setTitle(res.data.title || "");
        setPrice(res.data.price || "");
        setCategory(res.data.category || "");
        setImage(res.data.image || "");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Failed to load product");
      });
  }, [id, navigate]);

  const update = (e) => {
    e.preventDefault();

    const updatedProduct = {
      title,
      price,
      category,
      image,
    };

    axios
      .put(
        `http://localhost:3001/Sheocategory/${id}`,
        updatedProduct
      )
      .then(() => {
        toast.success("Product Updated Successfully");
        navigate("/ManageProducts");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Update Failed");
      });
  };

  return (
    <div className="admin-layout">
      <Addminepage />

      <div className="admin-content">
        <h2 className="page-title">Edit Product</h2>

        <div className="prev">
          {image && (
            <div
              className="preview-image"
              style={{ display: "flex", gap: "20px" }}
            >
              <img src={image} alt="Preview" />
            </div>
          )}
        </div>

        <form className="edit-form" onSubmit={update}>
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
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <button type="submit">
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;