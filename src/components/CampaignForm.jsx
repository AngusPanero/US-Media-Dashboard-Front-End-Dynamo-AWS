/* import { useState } from "react";
import api from "../services/api";
import "../styles/card.css";
import "../styles/buttons.css"

const CampaignForm = ({ onCreated }) => {
    const [form, setForm] = useState({
        name: "",
        client: "",
        platform: "",
        budget: "",
        units: "",
    });

    const margin = form.budget && form.units ? 
        (form.budget / form.units).toFixed(2) : 0;

    const handleChange = e => {
        setForm({
        ...form,
        [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const data = {
        ...form,
        budget: Number(form.budget),
        units: Number(form.units)
        };
        await api.post("/campaigns", data);
        onCreated();
    };

    return (
        <form className="card" onSubmit={handleSubmit}>
        <h2>Crear campaña</h2>

        <input name="name" placeholder="Nombre" onChange={handleChange} />
        <input name="client" placeholder="Cliente" onChange={handleChange} />
        <input name="platform" placeholder="Plataforma" onChange={handleChange} />
        <input name="budget" placeholder="Presupuesto" type="number" onChange={handleChange} />
        <input name="units" placeholder="Unidades" type="number" onChange={handleChange} />

        <p>Margen: {margin}</p>

        <button type="submit">Crear</button>
        </form>
    );
};

export default CampaignForm; */