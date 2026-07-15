import Image from "next/image";
import { PageHero } from "../../components/PageHero";
import { OrderButton } from "../../components/OrderButton";
import { categories } from "../../lib/menu";

export const metadata = { title: "Menu | Souvlaki Taverna", description: "Explore authentic Greek souvlaki, gyros, platters, salads and homemade dips." };
export default function MenuPage(){return <main><PageHero eyebrow="Fresh from the grill" title="The taverna" accent="menu." copy="Classic Greek street food, generous platters and bright Mediterranean sides—prepared fresh to order." image="/images/gyro-platter.png"/><section className="menu-page section">{categories.map((cat,ci)=><div className="menu-category" key={cat.title}><div className="category-title"><span>0{ci+1}</span><h2>{cat.title}</h2></div><div className="menu-items">{cat.items.map(([name,desc,price])=><article key={name}><div><h3>{name}</h3><p>{desc}</p></div><strong>{price}</strong></article>)}</div></div>)}</section><section className="menu-cta"><Image src="/images/hero-souvlaki.png" alt="Souvlaki platter" width={1536} height={1024}/><div><p className="eyebrow">Hungry yet?</p><h2>Your Greek feast is one call away.</h2><OrderButton label="Call to order"/></div></section></main>}
