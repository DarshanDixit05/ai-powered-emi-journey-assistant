import { useState } from "react";
import EmiConversionCard from "./components/EmiConversionCard";
import ChatPanel from "./components/ChatPanel";

export default function App() {
  const [selectedTenure, setSelectedTenure] = useState(6);
  const [currentEmi, setCurrentEmi] = useState(8166);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white p-6 relative transition-all duration-300">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-wider text-gray-400">
          Bill to EMI conversion
        </p>

        <h1 className="text-3xl font-semibold mt-2">
          Convert your bill to easy instalments
        </h1>

        <EmiConversionCard
          selectedTenure={selectedTenure}
          setSelectedTenure={setSelectedTenure}
          currentEmi={currentEmi}
          setCurrentEmi={setCurrentEmi}
        />
      </div>

      <ChatPanel selectedTenure={selectedTenure} currentEmi={currentEmi} />
    </div>
  );
}