import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";
import "../styles/buttons.css";

const EditCampaign = () => {
    const { id } = useParams();        
    const navigate = useNavigate();   
    const [form, setForm] = useState(null);

    useEffect(() => {
        api.get(`/campaigns/${id}`).then(res => setForm(res.data));
    }, [id]);

    const change = e => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();

        await api.put(`/campaigns/${id}`, {
            ...form,
            budget: Number(form.budget),
            units: Number(form.units)
        });

        navigate("/");  
    };

    if (!form) return <p>Cargando...</p>;

    return (
        <form className="form-container" onSubmit={submit}>
            <h2>Editar campaña</h2>

            <input name="name" value={form.name} onChange={change} />
            <input name="client" value={form.client} onChange={change} />
            <input name="platform" value={form.platform} onChange={change} />
            <input type="number" name="budget" value={form.budget} onChange={change} />
            <input type="number" name="units" value={form.units} onChange={change} />

            <button className="btn violet">Guardar cambios</button>
        </form>
    );
};

export default EditCampaign;