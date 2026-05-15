import "./App.css";
import { useState } from "react";
import { Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import Header from "./components/Header";
import WallDecor from "./components/wallDecor";
import Home from "./components/home";
import Lights from "./components/lights";
import Kitchen from "./components/kitchen";
import AddProduct from "./components/admin/AddProduct.jsx";
import Layout from "./components/admin/Layout.jsx";
import Products from "./components/admin/Products.jsx";
import Adminlogin from "./components/admin/Adminlogin.jsx";
import Dashboard from "./components/admin/Dashboard.jsx";
import Product from "./components/Product.jsx";
import AllProducts from "./components/admin/AllProducts.jsx";
import Footer from "./components/Footer.jsx";
import Cart from "./features/cart/Cart.jsx";
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="App">
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/walldecor" element={<WallDecor />} />
            <Route path="/lighting" element={<Lights />} />
            <Route path="/kitchen" element={<Kitchen></Kitchen>} />
            <Route path="/addProduct" element={<AddProduct />} />
            <Route path="/product" element={<Product />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/allproducts" element={<AllProducts></AllProducts>} />
            <Route path="/adminlogin" element={<Adminlogin></Adminlogin>} />
            <Route path="/cart" element={<Cart></Cart>} />
            <Route path="/footer" element={<Footer></Footer>} />

            <Route path="/admin" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="/admin/addproduct" element={<AddProduct />} />
              <Route path="/admin/products" element={<Products />} />
            </Route>
          </Routes>
          <Footer></Footer>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
{
  /* <Route path="/state" element={<State></State>} />
          <Route path="/task" element={<Task></Task>} />
          <Route path="/crud" element={<Crud></Crud>} /> */
}
