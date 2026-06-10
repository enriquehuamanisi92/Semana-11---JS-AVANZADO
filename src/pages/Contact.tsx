import { useState } from "react";

type FormData = {
    name: string;
    email: string;
    interest: string;
};

const initialData: FormData = {
    name: "",
    email: "",
    interest: "",
};

export function Contact() {
    const [form, setForm] = useState<FormData>(initialData);
    const [sent, setSent] = useState(false);

    // Función para manejar cambios en los inputs
    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    }

    // Función para manejar el envío (ahora fuera de handleChange)
    function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        
        if (!form.name.trim() || !form.email.trim()) {
            alert("Completa nombre y correo.");
            return;
        }
        
        console.log("Formulario enviado:", form);
        setSent(true);
    }

    if (sent) {
        return <p>¡Gracias por contactarnos!</p>;
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
            
            <select name="interest" value={form.interest} onChange={handleChange}>
                <option value="">Selecciona un interés</option>
                <option value="curso">Curso</option>
                <option value="info">Más información</option>
            </select>

            <button type="submit">Enviar</button>
        </form>
    );
}