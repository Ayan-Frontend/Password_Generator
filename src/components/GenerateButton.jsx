import React from "react";

const GenerateButton = ({ generateRandomString }) => {
  return (
    <button
      onClick={generateRandomString}
      className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
    >
      Generate New String
    </button>
  );
};

export default GenerateButton;
