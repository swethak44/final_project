import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext"; 
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import { AiOutlineHeart } from "react-icons/ai";
import shop from "./shop.json";
import "./shopproducts.css";

import img5 from "../components/img/img5.png";
import img6 from "../components/img/img6.png";
import img7 from "../components/img/img7.png";
import img8 from "../components/img/img8.png";
import imgb1 from "../components/img/imgb1.png";
import imgb2 from "../components/img/imgb2.png";
import imgb3 from "../components/img/imgb3.png";
import imgb4 from "../components/img/imgb4.png";

const images = { img5, img6, img7, img8, imgb1, imgb2, imgb3, imgb4 };

const Shopproducts = () => {
  const [clickedCard, setClickedCard] = useState(null);
  const { addToCart } = useContext(CartContext); 

  const handleCardClick = (id) => {
    setClickedCard(id);
    setTimeout(() => setClickedCard(null), 200);
  };

  return (
    <div className="container mt-4">
      <Row>
        {shop.map((product) => (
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
                />

                <AiOutlineHeart
                  size={22}
                  className="position-absolute bottom-0 end-0 m-2"
                  style={{ cursor: "pointer" }}
                />
              </div>

              <Card.Body className="text-center">
                <div className="text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      color={i < Math.round(product.rating) ? "gold" : "lightgray"}
                    />
                  ))}
                </div>
                <Card.Title className="mt-2 fs-6">{product.name}</Card.Title>
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <span style={{ textDecoration: "line-through", color: "gray", fontSize: "14px" }}>
                    {product.oldPrice}
                  </span>
                  <span style={{ fontWeight: "bold", color: "black", fontSize: "16px" }}>
                    {product.newPrice}
                  </span>
                </div>
                <button
                  className="btn btn-danger mt-2"
                  style={{ padding: "4px 10px", fontSize: "13px", borderRadius: "6px" }}
                  onClick={() => addToCart(product)} 
                >
                  Add to cart
                </button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Shopproducts;
