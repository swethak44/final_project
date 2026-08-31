import React from 'react'
import { Container,Row,Col } from 'react-bootstrap'
import './shop.css'
import imgi from '../components/img/imgi.jpg';
import imgj from '../components/img/imgj.jpg';
import imgk from '../components/img/imgk.jpg';
import Shopproducts from './Shopproducts';

export default function Shop() {
  return (
    <div>
      <div className='shopbg'>
        <div className='text'>
          <h1>Supersize your <br/>Wardrobe</h1>
          <p style={{ color: "crimson", fontSize:"18px",marginLeft:"80px"}} >

            Select clothes from the best designers to create you own fresh <br/>looks this season!
          
          </p>
          <button className='btn-explore'>Explore</button>
        </div>

      </div>
      <Container className="my-5">
        <h2 className='text-center mt-5'>Discover more Good things</h2>
        <Row className="g-4 mt-3">
          <Col lg={4} md={6} sm={12}>
            <div className="design-box">
              <div className="design-content">
                <h6>Explore new</h6>
                <h4>Give the gift <br /> of choice</h4>
                <a href="#" className="row-btn">Show me all</a>
              </div>
              <div className="design-img">
                <img src={imgi} alt="gift choice" />
              </div>
            </div>
          </Col>

          <Col lg={4} md={6} sm={12}>
            <div className="design-box">
              <div className="design-content">
                <h6>Explore new</h6>
                <h4>Give the gift <br /> of choice</h4>
                <a href="#" className="row-btn">Show me all</a>
              </div>
              <div className="design-img">
                <img src={imgj} alt="gift choice" />
              </div>
            </div>
          </Col>

          <Col lg={4} md={6} sm={12}>
            <div className="design-box">
              <div className="design-content">
                <h6>Explore new</h6>
                <h4>Give the gift <br /> of choice</h4>
                <a href="#" className="row-btn">Show me all</a>
              </div>
              <div className="design-img">
                <img src={imgk} alt="gift choice" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <div>
        <h2 className='text-center mt-5'>Look At Our Trending Products</h2>
        <Shopproducts/>
      </div>
    </div>
  )
}
