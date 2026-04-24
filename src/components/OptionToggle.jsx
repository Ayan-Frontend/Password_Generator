import React from "react";

const OptionToggle = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center gap-3 text-white bg-slate-700 p-3 rounded-lg border border-slate-600 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4"
      />
      {label}
    </label>
  );
};

export default OptionToggle;
