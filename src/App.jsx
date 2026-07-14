import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Cart from "./Pages/Cart/Cart";
import Collection from "./Pages/Collection/Collection";
import Sheocate from "./Pages/SheoCate/Sheocate";
import SingleProduct from "./Pages/SingleProduct/SingleProduct";
import Paymentform from "./Pages/Paymetform/Paymentform";
import BuyProducts from "./Pages/BuyProducts/BuyProducts";
import BlockedPage from "./Pages/BlockedPage/BlockedPage";

import ProtectedRoute from "./Pages/Protect";
import AdminProtectedRoute from "../AdmineProtector";
import AdminDashbord from "./Admin/AdmineDashbord/AdminDashbord";
import AddProducts from "./Admin/AddProducts/AddProducts";
import MannageProducts from "./Admin/MannageProducts/MannageProducts";
import ProductsUpdates from "./Admin/UpdateProducts/ProductsUpdates";
import UserList from "./Admin/UserList/UserList";
import UserDetails from "./Admin/UserDetail/UserDetails";
import Offerpro from "./Component/Offerpro/Offerpro";
import Navbar from "./Component/Navbar/Navbar";




function App() {
  return (
    <>
          

    <Routes>
<Route path="/blocked" element={<BlockedPage />} />
     

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

  

      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route
  path="/specialproducts/:id"
  element={
    <ProtectedRoute>
      <Offerpro />
    </ProtectedRoute>
  }
/>

      <Route
        path="/collections"
        element={
          <ProtectedRoute>
            <Collection />
          </ProtectedRoute>
        }
      />

      <Route
        path="/BuyProducts"
        element={
          <ProtectedRoute>
            <BuyProducts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/sheocategory/:id"
        element={
          <ProtectedRoute>
            <Sheocate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/product/:id"
        element={
          <ProtectedRoute>
            <SingleProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/paymentsection"
        element={
          <ProtectedRoute>
            <Paymentform />
          </ProtectedRoute>
        }
      />


      

      <Route
        path="/Admine"
        element={
        <AdminProtectedRoute>
          <AdminDashbord />
        </AdminProtectedRoute>
        }
      />
      <Route
        path="/Dashboard"
        element={
        <AdminProtectedRoute>
          <AdminDashbord />
        </AdminProtectedRoute>
        }
      />

      <Route
        path="/AddProducts"
        element={
          <AdminProtectedRoute>
          <AddProducts/>
        </AdminProtectedRoute>
          
        }
      />

      <Route
        path="/ManageProducts"
        element={
         <AdminProtectedRoute>
          <MannageProducts/>
        </AdminProtectedRoute>
        }
      />

      <Route
        path="/productsUpadates/:id"
        element={
           <AdminProtectedRoute>
          <ProductsUpdates/>
        </AdminProtectedRoute>
        }
      />

      <Route
        path="/userList"
        element={
           <AdminProtectedRoute>
          <UserList/>
        </AdminProtectedRoute>
        }
      />

      <Route
        path="/userDetails/:id"
        element={
         <AdminProtectedRoute>
          <UserDetails/>
        </AdminProtectedRoute>
        }
      />

    </Routes>
    </>
  );
}

export default App;