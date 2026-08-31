import React, { useState } from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import { AiOutlineHeart } from "react-icons/ai";
import salesmen from "./salesmen.json";  
import "./salesmen.css";

import imgl from "../components/img/imgl.jpg";
import imgm from "../components/img/imgm.jpg";
import imgn from "../components/img/imgn.jpg";
import imgp from "../components/img/imgp.jpg";


const images = { imgl, imgm, imgn, imgp };

const Salesmen = () => {
  const [clickedCard, setClickedCard] = useState(null);

  const handleCardClick = (id) => {
    setClickedCard(id);
    setTimeout(() => setClickedCard(null), 200);
  };

  return (
    <div className="container mt-4">
      <Row>
        {salesmen.map((product) => (
          <Col md={3} sm={6} xs={12} key={product.id} className="mb-4">
            <Card
              className={`h-100 border-0 product-card ${
                clickedCard === product.id ? "clicked" : ""
              }`}
              onClick={() => handleCardClick(product.id)}
            >
              <div className="position-relative">
                {product.badge && (
                  <Badge
                    bg={
                      product.badge === "HOT"
                        ? "danger"
                        : product.badge === "SALE"
                        ? "success"
                        : "primary"
                    }
                    className="position-absolute top-0 start-0 m-2"
                  >
                    {product.badge}
                  </Badge>
                )}

                <Card.Img
                  variant="top"
                  src={images[product.image]}
                  alt={product.name}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />

                <AiOutlineHeart
                  size={22}
                  className="position-absolute bottom-0 end-0 m-2"
                  style={{ cursor: "pointer" }}
                />
              </div>

              <Card.Body className="text-start">
                
                <div className="text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      color={i < Math.round(product.rating) ? "gold" : "lightgray"}
                    />
                  ))}
                </div>

                <Card.Title className="mt-2 fs-6">{product.name}</Card.Title>
                        {product.promo && (
                            <div
                                style={{
                                    fontSize: "12px",
                                    color: "crimson",
                                    marginBottom: "4px",
                                    textAlign: "left"
                                }}
                            >
                                {product.promo}
                            </div>
                        )}


                
                <div className="d-flex align-items-center gap-2 mt-1">
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "gray",
                      fontSize: "14px",
                    }}
                  >
                    {product.oldPrice}
                  </span>
                  <span
                    style={{
                      fontWeight: "bold",
                      color: "black",
                      fontSize: "16px",
                    }}
                  >
                    {product.newPrice}
                  </span>
                </div>
                <button
                  className="btn btn-danger mt-2"
                  style={{ padding: "4px 10px", fontSize: "13px", borderRadius: "6px" }}
                >
                  buy now
                </button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Salesmen;
