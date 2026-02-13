import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const generateData = (cycleLength) => {
  let data = [];
  for (let i = 1; i <= cycleLength; i++) {
    let phase = "Normal";
    if (i <= 5) phase = "Period";
    else if (i === cycleLength - 14) phase = "Ovulation";
    else if (i >= cycleLength - 18 && i <= cycleLength - 10) phase = "Fertile";

    data.push({ day: i, value: 1, phase });
  }
  return data;
};

function CycleChart({ cycleLength }) {
  return (
    <div className="h-48">
      <ResponsiveContainer>
        <BarChart data={generateData(cycleLength)}>
          <XAxis dataKey="day" />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CycleChart;
