import React from "react";
import Navbar from "./components/Navbar";
import {
  BrowserRouter,
  Route,
  Routes,
  Outlet,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import AdminRoute from "./Routes/AdminRoute";
import UserRoute from "./Routes/UserRoute";
import AdminLayout from "./pages/Admin/AdminLayout";
import Details from "./pages/Details";
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import UserDashboard from "./pages/User/UserDashboard";
import Profile from "./pages/Profile";
import User from "./pages/Admin/User";
import Product from "./pages/Admin/Product";
import Category from "./pages/Admin/Category";
import Checkout from "./pages/Checkout";
import FAQ from "./pages/FAQ";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Privacy from "./pages/Privacy";
import About from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Admin/Orders";
import Userorders from "./pages/Userorders";

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Shop" element={<Shop />} />
          {/* <Route path="/Categories" element={<Categories />} /> */}
          <Route path="/Cart" element={<Cart />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/Userorders" element={<Userorders />} />
          <Route path="/Wishlist" element={<Wishlist />} />
          <Route path="/Checkout" element={<Checkout />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        {/* Admin Dashboard */}
        <Route
          path="/dashboard/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<User />} />
          <Route path="products" element={<Product />} />
          <Route path="categories" element={<Category />} />
          <Route path="orders" element={<Orders />} />
        </Route>

        {/* User Dashboard */}
        <Route
          path="/dashboard/user"
          element={
            <UserRoute>
              <UserDashboard />
            </UserRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
