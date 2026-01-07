import { Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import CartPage from "./CartPage";
import NavbarPage from "./NavbarPage";
import ProductPage from "./ProductPage";
import ProductDetails from "./ProductDetails";
//import FormPage from "./FormPage";
import RegisterPage from "./RegisterPage";
//import Dummy from "./Dummy";
import { useState } from "react";

function App() {
  const [cartCount, setCartCount] = useState(0);
  function handleAddToCart() {
    const result = window.confirm("DO you want to add this product to cart?");
    if (result === true) {
      /*If cartCount = 0, React sees:
        setCartCount(1);
        setCartCount(1);
      ❌ Final value = 1 (wrong) 

      so we are using prev..
      setCartCount(prev => prev + 1);
      setCartCount(prev => prev + 1);
    React processes it as:
      prev = 0 → 1
      prev = 1 → 2
      */
      setCartCount((prev) => prev + 1);//(cartCount) => cartCount+1
    }
  }
  return (
    <div>
      <NavbarPage />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route
          path="/products"
          element={
            <ProductPage onAddToCart={handleAddToCart} cartCount={cartCount} />
          }
        />
        {/*<Route path="/hello/:name" element={<Dummy />} /> */}
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />
        <Route path="/RegisterPage" element={<RegisterPage />} />
      </Routes>
    </div>
  );
}
export default App;
