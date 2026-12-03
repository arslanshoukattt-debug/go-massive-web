import Image from "next/image";

/* Real products from brands on the logo wall, shown with the brand name only.
 * Deliberately carries no results: growth figures stay anonymous in the
 * case studies and are never placed next to a named brand. */
/* Order matters: the rail loops, so no brand sits next to itself,
 * including across the seam from the last card back to the first. */
const work = [
  { src: "/work/hw-dudley.webp", alt: "Hallowood Furniture Dudley office desk", brand: "Hallowood Furniture", logo: "hallowood", where: "Amazon listing" },
  { src: "/work/hs-chipotle.webp", alt: "Hot Star Honey Chipotle Chilli Honey", brand: "Hot Star Honey", logo: "hot-star-honey", where: "Amazon listing" },
  { src: "/work/cz-socks.webp", alt: "Calzitaly women's sheer pop socks, three pairs", brand: "Calzitaly", logo: "calzitaly", where: "Amazon listing" },
  { src: "/work/wn-whitening.webp", alt: "Wellnesse whitening hydroxyapatite toothpaste", brand: "Wellnesse", logo: "welnesse", where: "Amazon listing" },
  { src: "/work/bb-fireplug.webp", alt: "Bigfoot Bushcraft Fire Plugs kit", brand: "Bigfoot Bushcraft", logo: "bigfoot-bushcraft", where: "Website listing" },
  { src: "/work/hw-aston.webp", alt: "Hallowood Furniture Aston nest of tables", brand: "Hallowood Furniture", logo: "hallowood", where: "Amazon listing" },
  { src: "/work/hs-scotch.webp", alt: "Hot Star Honey hot honey gift set", brand: "Hot Star Honey", logo: "hot-star-honey", where: "Amazon listing" },
  { src: "/work/cz-tights.webp", alt: "Calzitaly opaque 80 denier tights", brand: "Calzitaly", logo: "calzitaly", where: "Amazon listing" },
  { src: "/work/wn-strawberry.webp", alt: "Wellnesse strawberry children's toothpaste", brand: "Wellnesse", logo: "welnesse", where: "Amazon listing" },
  { src: "/work/lp-choco-duo.webp", alt: "Love & Peanut white and dark chocolate peanut butter duo", brand: "Love & Peanut", logo: "love-and-peanut", where: "Website listing" },
  { src: "/work/witt-etna.webp", alt: "Witt Etna Rotante 16 inch rotating pizza oven", brand: "Witt", logo: "witt", where: "Website listing" },
];

export function MadeByStrip() {
  return (
    <div className="madeby">
      <div className="madeby-head">
        <div>
          <p className="madeby-label">Made by Go Massive</p>
          <h3>Brands we’ve built <span>on the shelf.</span></h3>
        </div>
        <p>Product images from listings we built and run for brands we work with.</p>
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
                    <div><strong>{w.brand}</strong><small>{w.where}</small></div>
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
