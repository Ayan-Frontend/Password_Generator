import React from "react";
import Navbar from "./components/Navbar";
import GeneratorCard from "./components/GeneratorCard";

const App = () => {
  return (
    <div className="min-h-screen pb-10">
      <Navbar />
      <GeneratorCard />
    </div>
  );
};

export default App;
