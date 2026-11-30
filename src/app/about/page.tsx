import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about our tattoo and piercing artists and studio.",
};

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="page-inner">
        <Reveal><h1 className="page-title">ABOUT <span>US</span></h1></Reveal>
        <Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 32, alignItems: "center" }}>
            <div style={{ position: "relative", minHeight: 360 }}>
              <Image src="/images/slide-2.jpg" alt="Tattoo studio artist at work" fill sizes="(max-width: 760px) 100vw, 470px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h2 style={{ fontSize: 24, textTransform: "uppercase" }}>Creative ideas for tattoo and piercing</h2>
              <p style={{ color: "#777", lineHeight: 1.8, fontSize: 14 }}>
                Our resident artists combine technical skill with individual creative vision.
                Every appointment begins with a consultation, clear placement guidance and
                a custom design developed around the client.
              </p>
              <p style={{ color: "#777", lineHeight: 1.8, fontSize: 14 }}>
                We maintain professional standards for hygiene, safety and aftercare so
                each piece can heal beautifully.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
