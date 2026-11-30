import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { artists } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Staff",
  description: "Meet the resident tattoo and piercing artists.",
};

export default function StaffPage() {
  return (
    <main className="page-shell">
      <div className="page-inner">
        <Reveal><h1 className="page-title">OUR <span>STAFF</span></h1></Reveal>
        <div className="artist-grid" style={{ marginTop: 20 }}>
          {artists.map((artist, index) => (
            <Reveal key={artist.name} delay={index * 0.08}>
              <article className="artist-card" style={{ color: "#222" }}>
                <div className="artist-image">
                  <Image src={artist.image} alt={artist.name} fill sizes="210px" />
                </div>
                <h3>{artist.name}</h3>
                <p style={{ color: "#777" }}>{artist.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
