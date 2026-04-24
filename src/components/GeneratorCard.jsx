import React, { useState, useCallback, useEffect } from "react";
import StringDisplay from "./StringDisplay";
import LengthSlider from "./LengthSlider";
import OptionToggle from "./OptionToggle";
import GenerateButton from "./GenerateButton";

const GeneratorCard = () => {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");

  const generateRandomString = useCallback(() => {
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) {
      characters += "0123456789";
    }

    if (includeSymbols) {
      characters += "!@#$%^&*()_+[]{}|;:,.<>?";
    }

    let generatedString = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generatedString += characters[randomIndex];
    }

    setRandomString(generatedString);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
      <div className="space-y-6">
        <StringDisplay randomString={randomString} />

        <GenerateButton generateRandomString={generateRandomString} />

        <LengthSlider length={length} setLength={setLength} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <OptionToggle
            label="Include Numbers"
            checked={includeNumbers}
            onChange={() => setIncludeNumbers(!includeNumbers)}
          />
          <OptionToggle
            label="Include Symbols"
            checked={includeSymbols}
            onChange={() => setIncludeSymbols(!includeSymbols)}
          />
        </div>
      </div>
    </div>
  );
};

export default GeneratorCard;
