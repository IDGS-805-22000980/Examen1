import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/Cards";

export default function Gorras({ onAddToCart }) {
    const gorras = [
        { nombre: "Gorra Red Sox", precio: 500, imagen: "/static/GorraBoston.png" },
        { nombre: "Gorra Yankees", precio: 550, imagen: "/static/GorraYankees.png" },
        { nombre: "Gorra Dodgers", precio: 600, imagen: "/static/GorraDodgers.png" },

        { nombre: "Gorra Padres", precio: 650, imagen: "/static/GorraPadres.png" },
        { nombre: "Gorra Giants", precio: 700, imagen: "/static/GorraGiants.png" },
        { nombre: "Gorra Mets", precio: 750, imagen: "/static/GorraMets.png" },
    ];

    return (
        <Container>
            <h1 className="mb-4">Gorras</h1>
            <Row>
                {gorras.map((p, i) => (
                    <Col key={i} xs={12} sm={6} md={4} className="mb-4 d-flex">
                        <ProductCard {...p} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
