// src/pages/Home.jsx
import React from "react";
import Herosection from "../components/homePage/Herosection";
import MarriageCard from "../components/homePage/MarriageCard";
import BabyShower from "../components/homePage/BabyShower";
import PhotoSlider from "../components/homePage/PhotoSlider";


const Home = () => {
  return (
    <>
      <Herosection />
      <MarriageCard />
      <BabyShower />
      <PhotoSlider />
    </>
  );
};

export default Home;
