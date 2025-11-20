import { useState } from "react";
import api from "../services/api";
import "../styles/card.css";
import "../styles/form.css";
import "../styles/buttons.css";

const CreateCampaign = ({ onCreated }) => {
    const [form, setForm] = useState({
        name: "",
        client: "",
        platform: "",
        budget: "",
        units: "",
    });

    const margin = form.budget && form.units ? (form.budget / form.units).toFixed(2) : 0;

    const change = e => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();

        await api.post("/campaigns", {
            ...form,
            budget: Number(form.budget),
            units: Number(form.units)
        });

        onCreated();
    };

    return (
        <form className="form-container" onSubmit={submit}>
            <h2>Crear campaña</h2>

            <input name="name" placeholder="Nombre" onChange={change} />
            <input name="client" placeholder="Cliente" onChange={change} />
            <input name="platform" placeholder="Plataforma" onChange={change} />
            <input type="number" name="budget" placeholder="Presupuesto" onChange={change} />
            <input type="number" name="units" placeholder="Unidades" onChange={change} />

            <p className="margin-text">Margen estimado: {margin}</p>

            <button className="btn violet">Crear</button>
        </form>
    );
};

export default CreateCampaign;