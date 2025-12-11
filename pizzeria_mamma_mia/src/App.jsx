// import './App.css'
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar1 from './components/Navbar'
import Home from './pages/Home';
import Pizzas from './pages/Pizza';
import Footer from './components/Footer'
import Register from './pages/Register';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import { pizzaCart } from './pizzas';

import { Routes, Route } from 'react-router-dom';

function App() {
  const [usuarioRegistrado, setUsuarioRegistrado] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cart, setCart] = useState(pizzaCart);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const nuevoTotal = cart.reduce((sum, p) => sum + (Number(p.price) * Number(p.count || 0)), 0);
    setTotal(nuevoTotal);
  }, [cart]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);    
    setUsuarioRegistrado(null);
  };

  const increase = (id) => {
    setCart((prev) => prev.map((p) => p.id === id ? { ...p, count: p.count + 1 } : p));
  };

  const decrease = (id) => {
    setCart((prev) => prev.map((p) => p.id === id ? { ...p, count: Math.max(0, p.count - 1) } : p));
  };


  return (
    <>
      <div className='conteiner'>
        <div>
          <Navbar1 
            isLoggedIn={isLoggedIn}
            total={total}
            onLogout={handleLogout}
          />
        </div>        
        <Routes>
          <Route
            path='/'
            element={<Home />}
          />
          <Route
            path='/register'
            element={<Register setUsuarioRegistrado={setUsuarioRegistrado} />}
          />
          <Route
            path='/login'
            element={<Login usuarioRegistrado={usuarioRegistrado} onLogin={handleLogin} />}
          />
          <Route
            path='/cart'
            element={<Cart cart={cart} onIncrease={increase} onDecrease={decrease} />}
          />
          <Route
            path='/pizza/p001'
            element={<Pizzas/>}
          />
          <Route
            path='/profile'
            element={isLoggedIn && <Profile/>}
          />
          <Route
            path='*'
            element={<NotFound/>}
          />
        </Routes>
        <div>
          <Footer/>
        </div>
      </div>
    </>
  );
};

export default App;
