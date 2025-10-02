import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Home from "./pages/Home";
import Gorras from "./pages/Gorras";
import Jerseys from "./pages/Jerseys";
import Accesorios from "./pages/Accesorios";


function App() {
  const [carrito, setCarrito] = useState([]);

  const addToCart = (producto) => {
    setCarrito([...carrito, producto]);
  };

  return (
    <Router>
      
      <NavBar cartCount={carrito.length} />

      <div className="container my-4">
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/gorras" element={<Gorras onAddToCart={addToCart} />} />
          <Route path="/jerseys" element={<Jerseys onAddToCart={addToCart} />} />
          <Route path="/accesorios" element={<Accesorios onAddToCart={addToCart} />} />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;
