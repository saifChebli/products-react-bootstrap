import React , { useState } from "react";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import { Container, Row, Col } from "react-bootstrap";

const App = () => {

  const [cartItems , setCartItems] = useState([]) // create state to store and update products inside the cart


  const products = [
    {
      title:
        "Xiaomi Wired in-Ear Earphones with Mic, Ultra Deep Bass & Metal Sound Chamber (Blue)",
      image:
        "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691057474498-earphone.jpg",
      price: 1200,
      description:
        "Ergonomically angled to fit perfectly in your ear canal that provides long lasting comfort for every day usage.\r\nFeatures 1.25 meter long cable & L-shaped 3.5mm jack to connect with your phone. Due to the L-shape, the connector will deliver a strong & durable life.",
    },
     {
      title:
        "Sony WH-1000XM3 Bluetooth Wireless Over Ear Headphones with Mic (Silver)",
      image:
        "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692947383286-714WUJlhbLS._SL1500_.jpg",
      price: 2200,
      description:
        "Digital noise cancelling : Industry leading Active Noise Cancellation (ANC) lends a personalized, virtually soundproof experience at any situation\r\nHi-Res Audio : A built-in amplifier integrated in HD Noise Cancelling Processor QN1 realises the best-in-class signal-to-noise ratio and low distortion for portable devices.",
    },
  ];


  // function used to put the clicked product inside the cart

  const handleAddProduct = (product) => {
    setCartItems([...cartItems ,product]) // i wanna keep old elements and add new product to that array
  }

  
  return (
    <Container className="mt-4">
      <Row>
        <Col md={8}>
          <Row md={2} xs={1} className="g-4">
              {
                products.map((item , index) => (
                  <Col key={index}>
                    <ProductCard 
                      name={item.title}
                      price={item.price}
                      description={item.description}
                      image={item.image}
                      onAdd={() => handleAddProduct(item)}
                    />
                  </Col>
                ))
              }
          </Row>
        </Col>
        <Col md={4}>
          <Cart items={cartItems} />
        </Col>
      </Row>
    </Container>
  );
};

export default App;
