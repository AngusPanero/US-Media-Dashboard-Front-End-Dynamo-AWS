import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import EditCampaign from "./components/EditCampaign.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/edit/:id" element={<EditCampaign />} />
    </Routes>
  );
}

export default App;