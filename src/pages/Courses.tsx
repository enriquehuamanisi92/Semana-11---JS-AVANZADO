// src/pages/Courses.tsx
import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { courses } from "../data/courses";
export function Courses() {
    const [search, setSearch] = useState("");
    const filteredCourses = courses.filter((course) =>
        course.name.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <section>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <p className="text-danger fw-bold mb-1">Ruta /cursos</p>
                    <h1>Cursos disponibles</h1>
                </div>
                <span className="badge text-bg-dark">
                    {filteredCourses.length} resultados
                </span>
            </div>
            <input
                className="form-control mb-3"
                placeholder="Buscar curso..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
            <div className="row g-3">
                {filteredCourses.map((course) => (
                    <div className="col-md-3" key={course.
                        id}>
                        <ProductCard course={course} />
                    </div>
                ))}
            </div>
        </section>
    );
}