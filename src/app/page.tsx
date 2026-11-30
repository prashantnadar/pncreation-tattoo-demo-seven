import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { artists, gallery, services, site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  name: site.name,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "28 Jackson Blvd Ste 1020",
    addressLocality: "Chicago",
    addressRegion: "IL",
    postalCode: "60604",
  },
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeHero />

      <section className="intro-band">
        <Reveal>
          <h2>CARING FOR YOUR <span>NEW TATTOO!</span></h2>
          <p>
            At our studio, creativity meets precision. Our artists provide individual
            designs, careful placement and professional aftercare for every client.
          </p>
          <Link className="text-link" href="/about">Read more</Link>
        </Reveal>
      </section>

      <section className="resident-section content-pattern">
        <div className="section-inner">
          <Reveal><h2>RESIDENT ARTISTS</h2></Reveal>
          <div className="artist-grid">
            {artists.map((artist, index) => (
              <Reveal key={artist.name} delay={index * 0.08}>
                <article className="artist-card">
                  <div className="artist-image">
                    <Image src={artist.image} alt={artist.name} fill sizes="(max-width: 700px) 70vw, 210px" />
                  </div>
                  <h3>{artist.name}</h3>
                  <p>{artist.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="section-rule" />
        </div>
      </section>

      <section className="lower-grid section-inner">
        <Reveal className="footer-column">
          <h2>FOLLOW US</h2>
          <div className="social-row">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">t</a>
            <a href="#" aria-label="Instagram">i</a>
            <a href="#" aria-label="RSS">rss</a>
          </div>
        </Reveal>
        <Reveal className="footer-column" delay={0.08}>
          <h2>POPULAR SERVICES</h2>
          <ul className="service-list">
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </Reveal>
        <Reveal className="footer-column" delay={0.16}>
          <h2>LATEST WORK</h2>
          <div className="mini-gallery">
            {gallery.map((image) => (
              <Link href="/portfolio" key={image} className="mini-image">
                <Image src={image} alt="Tattoo portfolio work" fill sizes="100px" />
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal className="footer-column" delay={0.24}>
          <h2>OUR LOCATIONS</h2>
          <address>
            28 Jackson Blvd Ste 1020<br />
            Chicago, IL 60604<br />
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          </address>
        </Reveal>
      </section>
    </main>
  );
}
