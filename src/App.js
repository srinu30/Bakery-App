import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import AboutUs from "./components/AboutUs";
import Specials from "./components/Specials";
import Footer from "./components/Footer";
import OrderPage from "./components/OrderPage";
import Contact from "./components/Contact";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Top Navbar */}
        <Navbar />

        {/* Layout with Sidebar and Content */}
        <div className="app-layout">
          <Sidebar />
          <div className="app-content">
            <Routes>
              {/* Home Page Route */}
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <main className="container">
                      <AboutUs />
                      <ProductList />
                      <Specials />
                      <Contact />
                    </main>
                  </>
                }
              />
              {/* Product List Route */}
              <Route path="/products" element={<ProductList />} />
              {/* Order Page Route */}
              <Route path="/order" element={<OrderPage />} />
            </Routes>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;