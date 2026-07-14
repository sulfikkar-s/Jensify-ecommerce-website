import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/jensify-logo.png";
import "./Navbar.css";


import SearchResult from "../SearchResult/SearchResult";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();

  
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.userId) setIsLogin(true);
  }, []);

  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLogin(false);
    navigate("/login");
  };

  return (
    <>
      
      

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">

         
          <img
            src={logo}
            alt="Jensify logo"
            className="logo"
            onClick={() => navigate("/")}
          />

          
          <div className="search-area">
      
            <SearchResult />
          </div>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/">Home</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/BuyProducts">Shop</Link>
            <Link to="/cart">Cart</Link>

            {isLogin ? (
              <button className="logout" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <button className="login" onClick={() => navigate("/login")}>
                Login
              </button>
            )}
          </div>

          
         

         
          <div className="responses" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;