import axios from "axios";
import React, { useEffect, useState } from "react";
import './offer.css'
import { useNavigate } from "react-router-dom";


function Offerpro() {
  const navigate=useNavigate()
  const [specialproducts, setSpecialproducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/Specialproducts")
      .then((res) => {
        setSpecialproducts(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="ofr-container">
      {specialproducts.map((item) => (
        <div className="ofr" key={item.id} onClick={() => navigate(`/Specialproducts/${item.id}`)}>
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
        </div>
      ))}
    </div>
  );
}

export default Offerpro;
