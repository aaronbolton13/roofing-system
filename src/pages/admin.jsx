import { useEffect, useState } from "react";

export default function Admin() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/leads")
      .then(r => r.json())
      .then(setLeads);
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Leads</h2>
      {leads.map((l, i) => (
        <div key={i} style={{ marginBottom: 20 }}>
          <strong>{l.name}</strong><br />
          {l.phone}<br />
          {l.message}
        </div>
      ))}
    </div>
  );
}