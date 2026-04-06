import React from "react";
import { useLoaderData } from "react-router";
import DesignDataCard from "../Component/DesignDataCard";

const WebDesign = () => {
  const designData = useLoaderData();
  console.log(designData);

  return (
    <div >
      {designData.map((data) => <DesignDataCard key={data.id} project={data}></DesignDataCard>)}
    </div>
  );
};

export default WebDesign;
