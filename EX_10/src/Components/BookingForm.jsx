import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function BookingForm() {
  return (
    <Container className="booking-section">
      <h2>Book Your Table</h2>

      <Form>
        <Row>
          <Col md={4}>
            <Form.Control placeholder="Your Name *" />
          </Col>

          <Col md={4}>
            <Form.Control placeholder="Your Email *" />
          </Col>

          <Col md={4}>
            <Form.Select>
              <option>Select a Service</option>
              <option>Dine In</option>
              <option>Take Away</option>
              <option>Delivery</option>
            </Form.Select>
          </Col>
        </Row>

        <Form.Control
          as="textarea"
          rows={5}
          className="mt-4"
          placeholder="Please write your comment"
        />

        <Button className="send-btn mt-3">
          Send Message
        </Button>
      </Form>
    </Container>
  );
}

export default BookingForm;