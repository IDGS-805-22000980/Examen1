import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/Cards";

export default function Jerseys({ onAddToCart }) {
    const jerseys = [
        { nombre: "Jersey Yankees", precio: 1200, imagen: "/static/JerseyYankees.png" },
        { nombre: "Jersey Dodgers", precio: 1150, imagen: "/static/JerseyDodgers.png" },
        { nombre: "Jersey Red Sox", precio: 1100, imagen: "/static/JerseyBoston.png" },

        { nombre: "Jersey Padres", precio: 1250, imagen: "/static/JerseyPadres.png" },
        { nombre: "Jersey Giants", precio: 1300, imagen: "/static/JerseyGiants.png" },
        { nombre: "Jersey Mets", precio: 1350, imagen: "/static/JerseyMets.png" },
    ];

    return (
        <Container>
            <h1 className="mb-4">Jerseys</h1>
            <Row>
                {jerseys.map((p, i) => (
                    <Col md={4} className="mb-4" key={i}>
                        {/* Pasamos la función onAddToCart al ProductCard */}
                        <ProductCard {...p} onAddToCart={onAddToCart} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
