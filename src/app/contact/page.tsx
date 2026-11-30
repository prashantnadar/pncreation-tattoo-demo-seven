"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="page-shell">
      <div className="page-inner">
        <Reveal><h1 className="page-title">CONTACT <span>US</span></h1></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
          <Reveal>
            <h2 style={{ fontSize: 20, textTransform: "uppercase" }}>Our location</h2>
            <address style={{ color: "#777", lineHeight: 2, fontStyle: "normal", fontSize: 14 }}>
              {site.address}<br />
              <a href={`tel:${site.phone}`}>{site.phone}</a><br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </Reveal>
          <Reveal delay={0.08}>
            <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
              <input required name="name" aria-label="Name" placeholder="Name" style={{ height: 42, border: "1px solid #ddd", padding: "0 12px" }} />
              <input required name="email" type="email" aria-label="Email" placeholder="Email" style={{ height: 42, border: "1px solid #ddd", padding: "0 12px" }} />
              <textarea required name="message" aria-label="Message" placeholder="Message" rows={5} style={{ border: "1px solid #ddd", padding: 12 }} />
              <button type="submit" style={{ width: 130, height: 42, border: 0, background: "#ff3520", color: "#fff", textTransform: "uppercase", fontWeight: "bold" }}>
                Send
              </button>
              {sent && <p role="status" style={{ color: "#777", fontSize: 13 }}>Thank you. We will be in touch.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
