import React from "react";

const LengthSlider = ({ length, setLength }) => {
  return (
    <div>
      <label className="block text-white mb-2 font-medium">
        String Length: {length}
      </label>

      <input
        type="range"
        min="5"
        max="50"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        className="w-full cursor-pointer"
      />
    </div>
  );
};

export default LengthSlider;
