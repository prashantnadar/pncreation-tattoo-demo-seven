import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Browse selected tattoo and piercing portfolio work.",
};

const gallery = Array.from({ length: 12 }, (_, index) => `/images/gallery-${index + 1}.jpg`);

export default function PortfolioPage() {
  return (
    <main className="page-shell">
      <div className="page-inner">
        <Reveal><h1 className="page-title">PHOTO <span>GALLERY</span></h1></Reveal>
        <div className="gallery-page-grid">
          {gallery.map((image, index) => (
            <Reveal key={image} delay={(index % 3) * 0.07}>
              <figure className="gallery-page-item">
                <Image src={image} alt={`Tattoo portfolio artwork ${index + 1}`} fill sizes="(max-width: 520px) 100vw, (max-width: 760px) 50vw, 33vw" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
