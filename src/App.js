import { useState } from "react";
import PeriodForm from "./components/PeriodForm";
import PredictionResult from "./components/PredictionResult";
import CycleChart from "./components/CycleChart";
import { predictCycle } from "./utils/cycleCalc";

function App() {
  const [prediction, setPrediction] = useState(null);
  const [cycleLength, setCycleLength] = useState(28);

  const handlePredict = (date, cycle) => {
    setCycleLength(cycle);
    setPrediction(predictCycle(date, cycle));
  };

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center text-pink-600">
          Menstruation Tracker
        </h1>

        <PeriodForm onPredict={handlePredict} />
        <PredictionResult data={prediction} />
        <CycleChart cycleLength={cycleLength} />

        <p className="text-xs text-center text-gray-500">
          ⚠️ This is not medical advice.
        </p>
      </div>
    </div>
  );
}

export default App;
