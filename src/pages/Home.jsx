import { useState } from "react";
import CreateCampaign from "../components/CreateCampaign";
import CampaignList from "../components/CampaignList";

const Home = () => {
    const [reload, setReload] = useState(false);

    return (
        <>
            <CreateCampaign onCreated={() => setReload(!reload)} />
            <CampaignList key={reload} />
        </>
    );
};

export default Home;