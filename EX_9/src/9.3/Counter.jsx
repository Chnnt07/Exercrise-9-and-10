import { useState } from "react";

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function Counter() {

  const [count, setCount] = useState(0);

  return (
    <Card className="mb-4">

      <Card.Body>

        <Card.Title>
          Exercise 9.3
        </Card.Title>

        <h2>Count: {count}</h2>

        <Button
          variant="primary"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </Button>

        {" "}

        <Button
          variant="danger"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </Button>

      </Card.Body>

    </Card>
  );
}

export default Counter;