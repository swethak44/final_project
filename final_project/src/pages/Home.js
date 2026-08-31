import React from 'react';
import { Container,Row,Col } from 'react-bootstrap';
import './home.css';
import Products from './Product';
import image from '../components/img/img1.png';
import imgi from '../components/img/imgi.jpg';
import imgj from '../components/img/imgj.jpg';
import imgk from '../components/img/imgk.jpg';


export default function Home() {

  return (
    <div>
      <div className='background'>
        <div className='text'>
          <h6>Trade-in-offer</h6>
          <p style={{ color: "crimson" }} >
            Super value deals <br />
            On all products!!!
          </p>
          <p style={{ fontSize: "15px", color: "GrayText" }}>Save more with coupons & up to 70% off!</p>
          <button className='btn-shop'>Shop now </button>
        </div>

      </div>
      <div className='brands'>

        <h2 >Quick Look At Our Brands</h2>
        
      </div>
      <div>
        <Products/>
      </div>
      <div>
        <Container>
          <Row style={{backgroundColor:"linen",marginTop:"50px",boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"}}>
            <Col lg={12}>
              <h2 className='text-center mt-3 '>Elegant & Modern</h2>
              <p className='fs-6 fw-light text-black ' style={{fontFamily:"sans-serif",textAlign:"left",padding:"20px",margin:"20px"}}>
                “Discover the latest collection of stylish dresses designed to make every moment special. 
                From casual everyday wear to elegant evening outfits, our range combines comfort, quality, and trendsetting designs. 
                Shop the perfect dress that reflects your personality and keeps you looking chic all day long.From everyday essentials
                to statement pieces, we've got a dress for every vibe.”
              </p>
            </Col>
          </Row>
          </Container>
      </div>
      <div>
        <Container>
          <Row >
            <Col lg={12}>
              <div
                className="d-flex align-items-stretch justify-content-center mt-5"
                style={{ gap: "0" }}
              >

                <div style={{ flex: "1" }}>
                  <img
                    src={image}
                    alt="fashion"
                    className="img-fluid h-100"
                    style={{
                      width: "100%",
                      objectFit: "cover",
                      borderTopLeftRadius: "12px",
                      borderBottomLeftRadius: "12px",
                    }}
                  />
                </div>


                <div
                  style={{
                    flex: "1",
                    backgroundColor: "white",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    borderTopRightRadius: "12px",
                    borderBottomRightRadius: "12px",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <h2 className="mb-3 text-center fs-1">Fashion & Comfort</h2>
                  <p
                    className="fw-light text-black"
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: "13px",
                    }}
                  >
                    we bring you dresses that blend fashion with comfort. Whether it's a
                    breezy summer dress, a classy office outfit, or a glamorous party
                    look, our collection is crafted to suit every occasion. Explore
                    colors, fabrics, and styles that redefine your wardrobe.
                  </p>
                  <button
                    style={{
                      backgroundColor: "black",
                      color: "white",
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "6px",
                      margin: "10px 0px 0px 190px",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontFamily: "sans-serif",
                      width:"120px",

                    }}
                  >
                    Shop Now
                  </button>
                  
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <div>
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
      </div>

      
    </div>
  )
}
