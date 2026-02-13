import { useState } from "react";

function PeriodForm({ onPredict }) {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState(28);

  return (
    <div className="space-y-4">
      <div>
        <label>Last Period Date</label>
        <input
          type="date"
          className="w-full p-2 border rounded-lg"
          onChange={(e) => setLastPeriod(e.target.value)}
        />
      </div>

      <div>
        <label>Cycle Length</label>
        <input
          type="number"
          value={cycleLength}
          className="w-full p-2 border rounded-lg"
          onChange={(e) => setCycleLength(e.target.value)}
        />
      </div>

      <button
        onClick={() => onPredict(lastPeriod, cycleLength)}
        className="w-full bg-pink-500 text-white py-2 rounded-lg"
      >
        Predict
      </button>
    </div>
  );
}

export default PeriodForm;
