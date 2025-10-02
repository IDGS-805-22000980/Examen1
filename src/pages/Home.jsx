import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/Cards";

export default function Home() {
    const productos = [
        { nombre: "Gorra Yankees", precio: 550, imagen: "/static/GorraYankees.png" },
        { nombre: "Jersey Dodgers", precio: 1200, imagen: "/static/JerseyDodgers.png" },
        { nombre: "Bate de Aluminio", precio: 900, imagen: "/static/BateDeAluminio.png" },
    ];

    return (
        <Container>
            <h1 className="mb-4">Productos destacados</h1>
            <Row>
                {productos.map((p, i) => (
                    <Col md={4} className="mb-4" key={i}>
                        <ProductCard {...p} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
