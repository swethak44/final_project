import React from 'react';
import './register.css';
import { FaUser,FaLock  } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Register() {
  return (
    <div>
       <div className='body'>
             <div className='wrapper'>
                <form action="">
                  <h1 className=' text-white' style={{marginRight:"50px"}}>Register</h1>
                  <div className="input-box">
      
                    <input type="text" placeholder='Username' required/>
                    <FaUser className='icon' />
      
                  </div>
                   <div className="input-box">
                    <input type="text" placeholder='Enter your email' required/>
                    <MdEmail  className='icon' />
      
                  </div>
      
                  <div className="input-box">
                    <input type="password" placeholder='Password' required/>
                    <FaLock className='icon' />
                  </div>
      
                  <div className="remember-forgot">
                    <label><input type="checkbox"/>Agree to terms and conditions </label>
                  </div>
      
                  <button type="submit">Register</button>
      
                  <div className="login-link">
                    <p className='fs-6'>Already have an account? <a href="/login">Login</a></p>
                  </div>
                </form>
             </div>
          </div>
    </div>
  )
}

