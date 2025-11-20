import { useEffect, useState } from "react";
import CampaignChart from "./CampaignChart";
import api from "../services/api";
import "../styles/card.css";
import "../styles/buttons.css";
import { Link } from "react-router-dom";

const CampaignList = () => {
    const [campaigns, setCampaigns] = useState([]);

    const loadData = () => {
        api.get("/campaigns")
            .then(res => setCampaigns(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("¿Seguro que querés eliminar esta campaña?")) return;

        await api.delete(`/campaigns/${id}`);
        loadData(); 
    };

    return (
        <div className="card">
            <h2>Campañas</h2>

            {campaigns.length === 0 ? (
                <p>No hay campañas aún.</p>
            ) : (
                campaigns.map(c => (
                    <div key={c.campaignId} className="campaign-item">
                        <h3>{c.name}</h3>
                        <p>Cliente: {c.client}</p>
                        <p>Plataforma: {c.platform}</p>
                        <p>Presupuesto: {c.budget}</p>
                        <p>Unidades: {c.units}</p>
                        <p>Margen: {c.margin}</p>

                        <div style={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
                            <Link to={`/edit/${c.campaignId}`} className="btn violet">
                                Editar
                            </Link>

                            <button
                                className="btn danger"
                                onClick={() => handleDelete(c.campaignId)}
                            >
                                Eliminar
                            </button>
                        </div>

                        <div className="card" style={{ marginTop: "1rem", display: "flex", justifyContent: "center" }}>
                            <CampaignChart budget={c.budget} units={c.units} />
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default CampaignList;