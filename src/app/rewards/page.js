"use client";

import { v4 as uuidv4 } from 'uuid';
import { useState } from "react";

export default function Home() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    setResponse("");
    const payload = {
    // example from tillo apii docs
    "client_request_id": uuidv4(), // randomised uuid -> '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d' (example from npm)
    "brand": "amazon",
    "face_value": {
      "amount": 10.0,
      "currency": "GBP"
    },
    "delivery_method": "url",
    "fulfilment_by": "partner",
    "sector": "{{YOUR_SECTOR}}"
    // this information becomes the signature -> [api_key]-POST-digital-issue-[client_request_id]-amazon-[utc_timestamp] -> hashed
    };

    try {
      const res = await fetch("/api/issuereward", {
        method: "POST",
        headers: {
        "Content-Type": "application/json; charset=utf-8",
        Accept: "application/json",
        "API-Key": API_KEY,
        Signature: SIGNATURE,
        Timestamp: TIMESTAMP,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2)); // display formatted response
    } catch (err) {
      console.error(err);
      setResponse("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "20vh",
      }}
    >
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          background: "white",
          color: "black",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        disabled={loading}
      >
        {loading ? "Calling API..." : "Call API"}
      </button>

      {response && (
        <pre
          style={{
            marginTop: "20px",
            color: "green",
            textAlign: "left",
            maxWidth: "600px",
            whiteSpace: "pre-wrap",
            wordWrap: "break-word",
            background: "#f0f0f0",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          {response}
        </pre>
      )}
    </main>
  );
}
