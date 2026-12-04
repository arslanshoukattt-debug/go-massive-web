import Image from "next/image";

/* Two rows of client logos drifting in opposite directions. Each row is
 * rendered twice so the loop is seamless; the copy is hidden from screen
 * readers. Hover pauses the row. Reduced motion shows a still, wrapped grid. */
export function LogoMarquee({ brands }: { brands: string[][] }) {
  const half = Math.ceil(brands.length / 2);
  const rows = [brands.slice(0, half), brands.slice(half)];
  return (
    <div className="logo-marquee">
      {rows.map((row, r) => (
        <div key={r} className={`logo-row${r === 1 ? " logo-row--reverse" : ""}`}>
          <div className="logo-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {row.map(([name, file]) => (
                  <li key={file}>
                    <Image src={`/logos/${file}.png`} alt={copy === 1 ? "" : name} width={150} height={64} sizes="150px" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
