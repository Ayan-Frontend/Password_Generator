import React from "react";

const StringDisplay = ({ randomString }) => {
  return (
    <div className="bg-slate-700 text-green-400 text-lg rounded-xl p-4 break-all min-h-20 flex items-center border border-slate-600">
      {randomString}
    </div>
  );
};

export default StringDisplay;
