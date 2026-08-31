import React from 'react';
import { Container,Row,Col } from 'react-bootstrap';
import './footer.css'

export default function Footer() {
  return (
    <div>
      <footer>
        <Container>
            <Row>
                <Col lg={2}>
                <h5 className="fs-5" style={{ marginTop: "30px", color: "black", fontFamily: "sans-serif" }}>SUPPORT</h5>
                <ul className="fs-6 p-2" style={{ listStyleType: "none", color: "black" }}>
                    <li>Help Center</li>
                    <li>Shipping</li>
                    <li>Returns</li>
                    <li>Contact Us</li>
                    
                </ul>

                </Col>
                <Col lg={2}>
                <h5 className="fs-5" style={{ marginTop: "30px", color: "black", fontFamily: "sans-serif" }}>ABOUT</h5>
                <ul className="fs-6 p-2" style={{ listStyleType: "none", color: "black" }}>
                    <li>About Us</li>
                    <li>Sustainability</li>
                    <li>careers</li>
                    
                </ul>

                </Col>
                <Col lg={2}>
                <h5 className="fs-5" style={{ marginTop: "30px", color: "black", fontFamily: "sans-serif" }}>SALES</h5>
                <ul className="fs-6 p-2" style={{ listStyleType: "none", color: "black" }}>
                    <li>Press & Affilates</li>
                    <li>Where We're Sold</li>
                    <li>Wholesale</li>
                    <li>Discounted Gear</li>
                    
                </ul>

                </Col>
                <Col lg={2}>
                <h5 className="fs-5" style={{ marginTop: "30px", color: "black", fontFamily: "sans-serif" }}>EXPLORE</h5>
                <ul className="fs-6 p-2" style={{ listStyleType: "none", color: "black" }}>
                    <li>Become an Ambassador</li>
                    <li>Blog</li>
                    <li>Wallpapers</li>
                    <li>Limited Edition</li>
                    
                </ul>

                </Col>
                <Col lg={1}></Col>
                <Col lg={3}>
                    <p style={{fontSize:"12px",margin:"40px 10px 10px 0px",textAlign:"justify"}}>Explore with us! Sign up to receive exclusive access to product drops, company news, and more.</p>
                    <div class="email">
                        <input type="email" placeholder="Email" required/>
                        <button type="submit">Submit</button>
                    </div>
                </Col>
            </Row>     
            
        </Container>
        <div className='footsec'>
              <Container>
                  <Row>
                        <Col lg={6}>
                          <h6 className='lead fs-6 text-black mt-5'>Copyright © 2025 StyleNest | Powered By StyleNest |</h6>
                    
                        </Col>
                        <Col lg={6}>
                            <ul className="fs-6 p-2 mt-5" style={{ listStyleType: "none", color: "black",marginLeft:"280px" }}>
                                <i class="fa-brands fa-square-facebook fs-3"></i>
                                <i class="fa-brands fa-square-instagram fs-3"></i>
                                <i class="fa-brands fa-square-youtube fs-3"></i>
                                <i class="fa-brands fa-linkedin fs-3"></i>
                                <i class="fa-brands fa-square-twitter fs-3"></i>
                            </ul>
                        </Col>
                  </Row>
              </Container>
          </div>
      </footer>
    </div>
  )
}
