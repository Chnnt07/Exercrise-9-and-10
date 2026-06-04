import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import PizzaCard from "./PizzaCard";

function Menu() {
  const pizzas = [
    {
      name: "Margherita Pizza",
      oldPrice: "$40.00",
      price: "$24.00",
      label: "SALE",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3"
    },
    {
      name: "Mushroom Pizza",
      price: "$25.00",
      image: "https://images.unsplash.com/photo-1548369937-47519962c11a"
    },
    {
      name: "Hawaiian Pizza",
      price: "$30.00",
      label: "NEW",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002"
    },
    {
      name: "Pesto Pizza",
      oldPrice: "$50.00",
      price: "$30.00",
      label: "SALE",
      image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e"
    }
  ];

  return (
    <Container className="menu-section">
      <h2>Our Menu</h2>

      <Row>
        {pizzas.map((pizza, index) => (
          <Col md={3} sm={6} xs={12} key={index}>
            <PizzaCard pizza={pizza} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Menu;