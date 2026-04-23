import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error("Failed");

      alert("Enquiry sent");

      setForm({ name: "", phone: "", message: "" });

    } catch (err) {
      console.error(err);
      alert("Backend not connected");
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>

      {/* HERO */}
      <section style={{ padding: "60px", background: "#111", color: "#fff" }}>
        <h1>Reliable Roofing in Leigh</h1>
        <p>Fast response. Affordable. Trusted local roofers.</p>
        <a href="#contact" style={{ color: "yellow" }}>Get a Free Quote</a>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "40px" }}>
        <h2>Our Services</h2>
        <ul>
          <li>Roof Repairs</li>
          <li>New Roofs</li>
          <li>Flat Roofing</li>
          <li>Emergency Callouts</li>
        </ul>
      </section>

      {/* TRUST */}
      <section style={{ padding: "40px", background: "#f5f5f5" }}>
        <h2>Why Choose Us</h2>
        <ul>
          <li>✔ 20+ Years Experience</li>
          <li>✔ Fully Insured</li>
          <li>✔ Fast Response</li>
          <li>✔ Free Quotes</li>
        </ul>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: "40px" }}>
        <h2>Customer Reviews</h2>
        <p>★★★★★ “Fixed my leak same day. Highly recommend.”</p>
        <p>★★★★★ “Professional and affordable.”</p>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "40px", background: "#eee" }}>
        <h2>Get a Free Quote</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <br /><br />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <br /><br />

          <textarea
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <br /><br />

          <button type="submit">Send Enquiry</button>
        </form>
      </section>

    </div>
  );
}