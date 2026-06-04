import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function PizzaCard({ pizza }) {
  return (
    <Card className="pizza-card">
      {pizza.label && <div className="sale-label">{pizza.label}</div>}

      <Card.Img variant="top" src={pizza.image} />

      <Card.Body>
        <Card.Title>{pizza.name}</Card.Title>

        <Card.Text>
          {pizza.oldPrice && (
            <span className="old-price">{pizza.oldPrice}</span>
          )}
          <span className="new-price">{pizza.price}</span>
        </Card.Text>

        <Button className="buy-btn">Buy</Button>
      </Card.Body>
    </Card>
  );
}

export default PizzaCard;