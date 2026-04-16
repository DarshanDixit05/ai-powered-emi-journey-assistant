import MetricCard from "./MetricCard";
import { TENURE_OPTIONS, BILL_AMOUNT, INTEREST_RATE } from "../util/constants";

export default function EmiConversionCard({
  selectedTenure,
  setSelectedTenure,
  currentEmi,
  setCurrentEmi,
}) {
  return (
    <div className="mt-6 bg-[#181818] border border-gray-800 rounded-3xl shadow-2xl p-6">
      <div className="grid grid-cols-3 gap-4 mb-6">
        <MetricCard label="Bill amount" value={BILL_AMOUNT} />
        <MetricCard
          label="Monthly EMI"
          value={`₹${currentEmi.toLocaleString("en-IN")}`}
          highlight
        />
        <MetricCard label="Interest rate" value={INTEREST_RATE} />
      </div>

      <p className="text-sm text-gray-400 mb-3">Select tenure</p>

      <div className="flex gap-3 flex-wrap mb-6">
        {TENURE_OPTIONS.map((item) => (
          <button
            key={item.months}
            onClick={() => {
              setSelectedTenure(item.months);
              setCurrentEmi(item.emi);
            }}
            className={`px-5 py-2 rounded-full border transition-all duration-300 ${
              selectedTenure === item.months
                ? "bg-blue-600 border-blue-500 text-white shadow-lg"
                : "border-gray-700 text-gray-300 hover:border-blue-500"
            }`}
          >
            {item.months} months
          </button>
        ))}
      </div>

      <button className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-3 rounded-2xl font-medium shadow-lg">
        Confirm and convert
      </button>
    </div>
  );
}
