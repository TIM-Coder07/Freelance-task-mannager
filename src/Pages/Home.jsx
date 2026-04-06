import React from "react";
import HomeBanner from "../Component/HomeBanner";
import MakeItReal from "../Component/MakeItReal";

const Home = () => {
  return (
    <div>
      <section>
        <HomeBanner></HomeBanner>
      </section>
      <section>
        <MakeItReal></MakeItReal>
      </section>
    </div>
  );
};

export default Home;
