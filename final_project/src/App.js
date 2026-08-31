import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigationbar from './components/Navigationbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Footer from './components/Footer';
import Shop from './pages/Shop';
import Sales from './pages/Sales';
import Contact from './pages/Contact';
import StyleNest from './pages/StyleNest';
import Cart from './pages/Cart';

export default function App() {
  return (
    <div>
     <BrowserRouter>
      
        <Navigationbar/> 
        

        <Routes>
          <Route path="/" element={<StyleNest/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart/>} />
         
          
        </Routes>

        <Footer/> 

      </BrowserRouter>
    </div>
  )
}
