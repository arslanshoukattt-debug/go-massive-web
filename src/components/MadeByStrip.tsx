import Image from "next/image";

/* Real products from brands on the logo wall, shown with the brand name only.
 * Deliberately carries no results: growth figures stay anonymous in the
 * case studies and are never placed next to a named brand. */
const work = [
  { src: "/work/lp-range.webp", alt: "Love & Peanut peanut butter range", brand: "Love & Peanut", logo: "love-and-peanut" },
  { src: "/work/qn-listing.webp", alt: "Qnaturals ActFast roll-on main listing image", brand: "Qnaturals", logo: "qnaturals" },
  { src: "/work/lp-bundle.webp", alt: "Love & Peanut four-jar bundle", brand: "Love & Peanut", logo: "love-and-peanut" },
  { src: "/work/qn-ad-relief.webp", alt: "Qnaturals ActFast ad creative", brand: "Qnaturals", logo: "qnaturals" },
  { src: "/work/lp-lotus.webp", alt: "Love & Peanut Lotus flavoured jars", brand: "Love & Peanut", logo: "love-and-peanut" },
];

export function MadeByStrip() {
  return (
    <div className="madeby">
      <div className="madeby-head">
        <div>
          <p className="madeby-label">Made by Go Massive</p>
          <h3>Brands we’ve built <span>on the shelf.</span></h3>
        </div>
        <p>Listing images, packaging and ad creative we produced for brands we work with.</p>
      </div>
      <div className="madeby-rail">
        <div className="madeby-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {work.map((w) => (
                <li key={w.src}>
                  <div className="madeby-img">
                    <Image src={w.src} alt={copy === 1 ? "" : w.alt} width={320} height={320} sizes="(max-width: 600px) 220px, 300px" />
                  </div>
                  <div className="madeby-meta">
                    <span className="madeby-logo"><Image src={`/logos/${w.logo}.png`} alt="" width={40} height={30} /></span>
                    <strong>{w.brand}</strong>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
