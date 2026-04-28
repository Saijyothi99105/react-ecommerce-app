import { useEffect, useState } from "react";
import './App.css';
import { Routes, Route, Navigate } from "react-router-dom";
import ProductDetails from "./components/pages/ProductDetails";
import { useNavigate } from "react-router-dom";
import Header from "./components/pages/Header";
import Cart from "./components/pages/Cart";


function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const navigate = useNavigate();

  return (
  <Routes>
    <Route
      path="/"
      element={
        <>
          <Header cartCount={cart.length} />
          <div className="container">
            <h1>Products</h1>
            <h2>Cart Items: {cart.length}</h2>

            <div className="products">
              {products.map((item) => (
                <div
                  className="card"
                  key={item.id}
                  onClick={() => navigate("/product", { state: item })}
                >
                  <h3>{item.title.slice(0, 40)}...</h3>
                  <p>${item.price}</p>
                  <img src={item.image} />

                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // 👈 prevents navigation
                      addToCart(item);
                    }}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      }
    />
    
    <Route
      path="/cart"
      element={
        <>
          <Header cartCount={cart.length} />
          <Cart cart={cart} />
        </>
      }
    />
    <Route 
      path="/product" 
      element={
        <>
          <Header cartCount={cart.length} />
          <ProductDetails />
        </>
      }
    />
  </Routes>
);
}

export default App;