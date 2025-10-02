import { Card, Button } from "react-bootstrap";
import Swal from "sweetalert2";

export default function ProductCard({ nombre, precio, imagen, onAddToCart }) {
    const handleAddToCart = () => {
        // Lanzamos la alerta y retornamos la promesa
        Swal.fire({
            title: "¡Agregado!",
            text: `${nombre} se agregó al carrito`,
            icon: "success",
            timer: 3000,
            showConfirmButton: false,
            timerProgressBar: true
        }).then((result) => {
            
            if (result.dismiss === Swal.DismissReason.timer) {
                console.log("La alerta se cerró sola después de 3 segundos.");
            } else {
                console.log("ℹLa alerta fue cerrada manualmente.");
            }
        });

        // Llamamos la función que viene desde App.jsx
        if (onAddToCart) {
            onAddToCart({ nombre, precio, imagen });
        }
    };

    return (
        <Card className="shadow-sm h-100">
            <Card.Img variant="top" src={imagen} alt={nombre} />
            <Card.Body className="d-flex flex-column">
                <Card.Title>{nombre}</Card.Title>
                <Card.Text className="text-muted">${precio}</Card.Text>
                <Button
                    variant="primary"
                    className="mt-auto"
                    onClick={handleAddToCart}
                >
                    Agregar al carrito
                </Button>
            </Card.Body>
        </Card>
    );
}
