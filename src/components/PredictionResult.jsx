function PredictionResult({ data }) {
  if (!data) return null;

  return (
    <div className="bg-pink-50 p-4 rounded-xl">
      <p>🩸 Next Period: {data.nextPeriod.toDateString()}</p>
      <p>🥚 Ovulation: {data.ovulation.toDateString()}</p>
      <p>
        🌱 Fertile Window:
        <br />
        {data.fertileStart.toDateString()} – {data.fertileEnd.toDateString()}
      </p>
    </div>
  );
}

export default PredictionResult;
