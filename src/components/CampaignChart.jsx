import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "../styles/card.css"
import "../styles/chart.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const CampaignChart = ({ budget, units }) => {
    const margin = units ? budget / units : 0;

    const data = {
        labels: ["Margen", "Costo"],
        datasets: [
        {
            data: [margin, budget - margin],
            backgroundColor: [
            "rgba(142, 45, 226, 0.9)",   
            "rgba(255, 255, 255, 0.15)"    
            ],
            borderColor: ["#ffffff22", "#ffffff22"],
            borderWidth: 2,
            hoverOffset: 10,
            cutout: "65%"
        }
        ]
    };

    const options = {
        plugins: {
        legend: {
            display: true,
            labels: {
            color: "#fff",
            font: { size: 14 }
            }
        },
        tooltip: {
            backgroundColor: "rgba(30,30,30,0.9)",
            titleColor: "#fff",
            bodyColor: "#ccc",
            borderColor: "#8e2de2",
            borderWidth: 1
        }
        }
    };

    return (
            <div className="chart-container">
                <Doughnut data={data} options={options} />
            </div>
    );
};

export default CampaignChart;