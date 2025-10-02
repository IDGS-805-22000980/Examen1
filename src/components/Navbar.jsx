import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NavBar({ cartCount }) {
    return (
        <Navbar bg="light" expand="lg" className="shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/">Tienda Beisbol</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <Nav.Link as={Link} to="/gorras">Gorras</Nav.Link>
                        <Nav.Link as={Link} to="/jerseys">Jerseys</Nav.Link>
                        <Nav.Link as={Link} to="/accesorios">Accesorios</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
