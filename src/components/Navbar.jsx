import React from "react";

const Navbar = () => {
  return (
    <div className="w-full bg-slate-900 shadow-lg py-4 px-6 text-center border-b border-slate-700">
      <h1 className="text-2xl md:text-3xl font-bold text-white">
        Random String Generator
      </h1>
      <p className="text-slate-400 mt-1 text-sm">
        Generate secure and random strings instantly
      </p>
    </div>
  );
};

export default Navbar;
