// src/components/ProductCard.tsx
import type { Course } from "../data/courses";
import { useCart } from "../context/CartContext";
type ProductCardProps = {
    course: Course;
};
export function ProductCard({ course }: ProductCardProps) {
    const { addToCart } = useCart();
    const badgeClass = course.available ? "text-bg-success" : "text-bg-secondary";
    return (
        <article className="card h-100 shadow-sm border-0">
            <div className="card-body">

                <div className="d-flex justify-content-between align-items-start gap-2">
                    <h3 className="h5 mb-2">{course.name}</h3>
                    <span className={`badge ${badgeClass}`}>
                        {course.available ? "Disponible" : "Agotado"}
                    </span>
                </div>
                <p className="text-muted mb-1">Nivel: {course.level}</p>
                <p className="fw-bold text-danger mb-3">S/ {course.price}</p>
                <button
                    className="btn btn-outline-danger btn-sm"
                    disabled={!course.available}
                    onClick={() => addToCart(course)}
                >
                    Agregar al carrito
                </button>
            </div>
        </article>
    );
}

