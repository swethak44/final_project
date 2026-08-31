import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { AiOutlineUser, AiOutlineShoppingCart, AiOutlineSearch } from "react-icons/ai";  
import logo from '../components/img/logo.png';
import { useContext } from "react";
import { CartContext } from "../context/CartContext";


export default function Navigationbar() {
     const { cartItems } = useContext(CartContext);
    return (
        <div>
            <nav 
                className="navbar navbar-expand-lg bg-white"  
                style={{ 
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", 
                    borderBottomLeftRadius:"12px",
                    borderBottomRightRadius:"12px" 
                }}
            >
                <div className="container">
                    
                    <a className="navbar-brand fw-semibold" href="/stylenest">
                        <img style={{height:"50px",width:"50px"}} src={logo} alt=""/> 
                        StyleNest
                    </a>
    
                    
                    <button 
                        className="navbar-toggler" 
                        type="button" 
                        data-bs-toggle="collapse" 
                        data-bs-target="#navbarSupportedContent" 
                        aria-controls="navbarSupportedContent" 
                        aria-expanded="false" 
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                   
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active text-black fw-semibold p-3" href="/home">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active text-black fw-semibold p-3" href="/shop">Shop</a>
                            </li>   
                            <li className="nav-item">
                                <a className="nav-link active text-black fw-semibold p-3" href="/sales">Sales</a>
                            </li> 
                            <li className="nav-item">
                                <a className="nav-link active text-black fw-semibold p-3" href="/contact">Contact</a>
                            </li> 
                        </ul>

                       
                        <ul className="ms-auto d-flex align-items-center gap-3" style={{listStyleType:"none", marginTop:"10px"}}>
                            <li className="nav-item">
                        
                                    <AiOutlineSearch size={22} style={{color:"black", cursor:"pointer"}} />
                                
                            </li>
                            <li className="nav-item">
                               <Link to="/cart" className="nav-link">
                                    <AiOutlineShoppingCart size={24} style={{color:"black", cursor:"pointer"}} />
                                </Link>
                              
                            </li>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link">
                                    <AiOutlineUser size={26} style={{color:"black", cursor:"pointer"}} />
                               </Link>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}
