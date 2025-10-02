import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/Cards";

export default function Accesorios({ onAddToCart }) {
    const accesorios = [
        { nombre: "Bate de Aluminio", precio: 900, imagen: "/static/BateDeAluminio.png" },
        { nombre: "Rodillera Mizuno", precio: 450, imagen: "/static/RodilleraMizuno.png" },
        { nombre: "Pelotas Oficiales", precio: 300, imagen: "/static/PelotasOficiales.png" },
        { nombre: "Spikes Tatis Jr.", precio: 350, imagen: "/static/SpikesTatisJr.png" },
    ];

    return (
        <Container className="mt-4">
            <h1 className="mb-4">Accesorios</h1>
            <Row>
                {accesorios.map((p, i) => (
                    <Col md={4} className="mb-4" key={i}>
                        {/* Pasamos la función onAddToCart al ProductCard */}
                        <ProductCard {...p} onAddToCart={onAddToCart} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
