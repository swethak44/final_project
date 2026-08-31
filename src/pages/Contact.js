import React from "react";
import './contact.css'
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-page py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <Container>
       
        <h2 className="text-center mb-4">Contact Us</h2>
        <p className="text-center mb-5">
          We’d love to hear from you! Please fill out the form or use the details below to reach us.
        </p>

        <Row>
          
          <Col md={6}>
            <h5>Send us a Message</h5>
            <Form>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formSubject">
                <Form.Label>Subject</Form.Label>
                <Form.Select>
                  <option>Order Issue</option>
                  <option>Return / Exchange</option>
                  <option>Product Inquiry</option>
                  <option>Other</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Write your message..." required />
              </Form.Group>

              <Button variant="danger" type="submit">
                Submit
              </Button>
            </Form>
          </Col>

          
          <Col md={6} className="mt-4 mt-md-0">
            <h5>Contact Information</h5>
            <p><FaEnvelope className="me-2 text-danger" /> support@StyleNest.com</p>
            <p><FaPhoneAlt className="me-2 text-danger" /> +91 98765 43210</p>
            <p><FaMapMarkerAlt className="me-2 text-danger" /> Hyderabad, India</p>

            <h6 className="mt-4">Customer Support</h6>
            <p>Mon – Sat: 9 AM – 7 PM</p>
            <p>We usually respond within 24 hours.</p>

            
            <div className="d-flex gap-3 mt-3" style={{marginLeft:"50px"}}>
              <a href="#" className="text-danger fs-4"><FaFacebook /></a>
              <a href="#" className="text-danger fs-4"><FaInstagram /></a>
              <a href="#" className="text-danger fs-4"><FaTwitter /></a>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
