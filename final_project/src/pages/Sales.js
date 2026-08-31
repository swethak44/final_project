import React from 'react';
import './sales.css';
import Saleswomen from './Saleswomen';
import Salesmen from './Salesmen';
import Salessec from './Salessec';

export default function Sales() {
  return (
    <div>
      <div className='salebg'>
        <div className='text'>
          <h1 style={{color:"crimson"}}>Mega Sale - <br/>Up to 60% OFF!</h1>
          <p style={{  fontSize:"18px",marginLeft:"80px"}} >

            Select clothes from the best designers to create you own fresh <br/>looks this season!
          
          </p>
          <button className='btn-buy'>Buy Now</button>
        </div>

      </div>
      <div>
        <h2 className='text-center mt-5'>Shop the Hottest Trends on Sale</h2>
      </div>
      <div>
        <Saleswomen/>
      </div>
      <div>
        <h2 className='text-center mt-5'>Best Sellers at Discounted Prices</h2>

      </div>
      <div>
        <Salesmen/>
      </div>
      <div>
        <h2  className='text-center mt-5'>Trending Now: On Sale</h2>
      </div>
      <div>
        <Salessec/>
      </div>
    </div>
  )
}
