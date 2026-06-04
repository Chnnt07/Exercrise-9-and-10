import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function Header() {
  return (
    <Navbar className="top-navbar" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand className="brand">Pizza House</Navbar.Brand>

        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">About Us</Nav.Link>
          <Nav.Link href="#">Contact</Nav.Link>
        </Nav>

        <Form className="d-flex search-box">
          <Form.Control type="search" placeholder="Search" />
          <Button variant="danger">🔍</Button>
        </Form>
      </Container>
    </Navbar>
  );
}


export default Header;