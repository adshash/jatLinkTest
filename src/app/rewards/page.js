"use client";

import { useState } from "react";

export default function Home() {
  const [response, setResponse] = useState("");

  async function handleClick() {
    const res = await fetch("/api/hello");
    const data = await res.json();
    setResponse(data.message);
  }

  return (
    <main style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "20vh" }}>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          background: "white",
          color: "black",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Call API
      </button>
      {response && <p style={{ marginTop: "20px", color: "green" }}>{response}</p>}
    </main>
  );
}
