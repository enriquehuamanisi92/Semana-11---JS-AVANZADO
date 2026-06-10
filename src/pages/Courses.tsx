// src/pages/Courses.tsx
import { ProductCard } from "../components/ProductCard";
import { courses } from "../data/courses";
export function Courses() {
    return (
        <section>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <p className="text-danger fw-bold mb-1">Ruta /cursos</p>
                    <h1>Cursos disponibles</h1>
                </div>
                <span className="badge text-bg-dark">{courses.length} cursos</span>
            </div>
            <div className="row g-3">
                {courses.map((course) => (
                    <div className="col-md-3" key={course.id}>
                        <ProductCard course={course} />
                    </div>
                ))}
            </div>
        </section>
    );
}