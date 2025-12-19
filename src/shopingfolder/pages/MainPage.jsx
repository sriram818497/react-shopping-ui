import React, { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Collections from "./components/Collections";
import WomenCollection from "./components/WomenCollection";

import { Gents, Ladies } from "./data";
import BannerWomen from "./components/BannerWomen";


const MainPage = () => {
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [ladiesFashion, setLadiesFashion] = useState(Ladies);
  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <BannerWomen/>
      <WomenCollection ladiesFashion={ladiesFashion}/>
      <Footer />
    </div>
  );
};

export default MainPage;
