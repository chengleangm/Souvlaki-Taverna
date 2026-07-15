import Image from "next/image";

export function PageHero({ eyebrow, title, accent, copy, image = "/images/hero-souvlaki.png" }) {
  return <section className="page-hero"><div><p className="eyebrow">{eyebrow}</p><h1>{title} <em>{accent}</em></h1><p>{copy}</p></div><Image src={image} alt="Authentic Greek food at Souvlaki Taverna" width={1536} height={1024} priority /></section>;
}
