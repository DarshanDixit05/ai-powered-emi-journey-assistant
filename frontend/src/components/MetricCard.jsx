export default function MetricCard({ label, value, highlight }) {
  return (
    <div className="bg-[#222] rounded-2xl p-4 border border-gray-800">
      <p className="text-xs text-gray-400">{label}</p>
      <p
        className={`text-xl font-semibold mt-1 ${
          highlight ? "text-blue-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
