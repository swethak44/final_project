import React, { useState } from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import { AiOutlineHeart } from "react-icons/ai";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "./products.json";
import "./product.css"; 

import imga from "../components/img/imga.jpg";
import imgb from "../components/img/imgb.jpg";
import imgc from "../components/img/imgc.jpg";
import imgd from "../components/img/imgd.jpg";
import imge from "../components/img/imge.jpg";
import imgf from "../components/img/imgf.jpg";
import imgg from "../components/img/imgg.jpg";
import imgh from "../components/img/imgh.jpg";

const images = { imga, imgb, imgc, imgd, imge, imgf, imgg, imgh };

const Products = () => {
  const [clickedCard, setClickedCard] = useState(null);
  const { addToCart } = useContext(CartContext);

  const handleCardClick = (id) => {
    setClickedCard(id);
    setTimeout(() => setClickedCard(null), 200); 
  };

  return (
    <div className="container mt-4">
      <Row>
        {products.map((product) => (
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
                  style={{  width: "100%",height: "auto", display: "block" }}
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
                <h6 className="fw-bold " style={{marginRight:"45px"}} >{product.price}</h6>
                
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

export default Products;
