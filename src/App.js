import { useState } from "react";

export default function App() {
  const [data, setData] = useState(null);
  const [color, setColor] = useState("gray");

  const runScenario = async (scenario) => {
    try {
      const res = await fetch(
        "https://ecocold-backend-demo.onrender.com/simulate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ scenario }),
        },
      );

      const result = await res.json();
      setData(result);

      if (result.risk_score > 0.9) setColor("red");
      else if (result.risk_score >= 0.45) setColor("gold");
      else setColor("green");
    } catch (err) {
      alert("API ERROR");
    }
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", padding: 40 }}>
      <h1>EcoCold Simulation Dashboard</h1>

      {/* Status Circle */}
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: color,
          margin: "20px auto",
        }}
      />

      {/* Buttons */}
      <div>
        <button onClick={() => runScenario("A")}>Scenario A</button>
        <button onClick={() => runScenario("B")}>Scenario B</button>
        <button onClick={() => runScenario("C")}>Scenario C</button>
      </div>

      {/* Data Panel */}
      {data && (
        <div style={{ marginTop: 30 }}>
          <h2>{data.scenario}</h2>
          <p>Temperature: {data.temperature_celsius}°C</p>
          <p>Battery: {data.battery_level_percent}%</p>
          <p>Door: {data.door_status}</p>
          <p>Risk Score: {data.risk_score}</p>
          <h3>{data.alert}</h3>
        </div>
      )}
    </div>
  );
}
