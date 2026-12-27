"use client";

import { useEffect, useState } from "react";

export default function AFGISystem() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  async function refresh() {
    try {
      const response = await fetch("/api/afgi-core/status", { cache: "no-store" });
      const result = await response.json();
      setData(result);
      setError(!response.ok);
    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);

  const card = {
    background: "#102a43",
    border: "1px solid #28547a",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "16px"
  };

  function service(name, active) {
    return (
      <div style={card}>
        <strong>{name}</strong>
        <p style={{ color: active ? "#48df9b" : "#ff7777" }}>
          {active ? "ONLINE" : "OFFLINE"}
        </p>
      </div>
    );
  }

  return (
    <main style={{ minHeight: "100vh", background: "#071522", color: "white", padding: "40px 20px", fontFamily: "Arial" }}>
      <div style={{ maxWidth: "1000px", margin: "auto" }}>
        <h1>AFGI GLOBAL</h1>
        <h2>CENTRAL INTELLIGENCE SYSTEM</h2>
        <p>Afghanistan Global Development Platform</p>

        <button
          onClick={refresh}
          style={{
            padding: "12px 24px",
            border: "none",
            borderRadius: "10px",
            background: "#1687e8",
            color: "white",
            cursor: "pointer",
            marginBottom: "24px"
          }}
        >
          Refresh System
        </button>

        {error && <p style={{ color: "#ff7777" }}>Some services are unavailable.</p>}

        {service("AFGI SUPER CORE", data?.core)}
        {service("OLLAMA AI", data?.services?.ollama)}
        {service("AFGI WEBSITE", data?.services?.website)}

        <div style={card}>
          <h3>GLOBAL DEVELOPMENT MODULES</h3>
          <ul style={{ lineHeight: 2 }}>
            <li>AI and Digital Infrastructure</li>
            <li>Economy and Investment</li>
            <li>Railway and Transportation</li>
            <li>Export and Import</li>
            <li>Digital Identity</li>
            <li>Smart Airports</li>
            <li>Energy and Roads</li>
            <li>Public Services</li>
            <li>Global Multilingual Platform</li>
          </ul>
          <small>Development modules planned — not yet connected.</small>
        </div>
      </div>
    </main>
  );
}