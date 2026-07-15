import Image from "next/image";
import Link from "next/link";
import { FaRegClock, FaStar } from "react-icons/fa6";
import { OrderButton } from "../components/OrderButton";

export default function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">Authentic Greek food · Phnom Penh</p><h1>Experience the <em>Taste</em> of Greece.</h1><p className="lead">Flame-grilled souvlaki, tender gyros, fresh pita and homemade dips—served with warm Greek hospitality in Sen Sok.</p><div className="hero-actions"><Link className="button" href="/menu">Explore menu</Link><a className="text-button" href="tel:+85512359958">Order by phone <span>→</span></a></div><div className="hero-meta"><span><FaStar/> Fresh daily</span><span><FaRegClock/> Open now</span></div></div>
      <div className="hero-image" role="img" aria-label="Greek souvlaki platter"/>
    </section>
    <aside className="offer"><div><small>WELCOME TO THE TAVERNA</small><strong>Fresh off the grill, every day.</strong></div><div className="offer-mark">OPA!</div><div><small>ORDER DIRECT</small><strong>012 359 958</strong></div><OrderButton/></aside>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">Our best delivered</p><h2>Greek favorites, <em>made right.</em></h2></div><p>Traditional recipes, quality meats and bright Mediterranean flavors—made fresh for every order.</p></div><div className="home-feature"><Image src="/images/gyro-platter.png" alt="Greek mixed grill platter" width={1254} height={1254}/><div><p className="eyebrow">Chef's choice</p><h3>Taverna Mixed Grill</h3><p>A generous taste of Greece for sharing—or keeping all to yourself.</p><Link href="/menu" className="button">See full menu</Link></div></div></section>
    <section className="story home-story"><div className="story-photo"><Image src="/images/hero-souvlaki.png" alt="Fresh souvlaki" width={1536} height={1024}/></div><div className="story-copy"><p className="eyebrow">A little slice of Greece</p><h2>Simple food.<br/><em>Big soul.</em></h2><p>Honest Greek cooking, well-seasoned meats, pillowy pita, crisp vegetables and dips made in-house.</p><Link className="button outline" href="/about">Our story</Link></div></section>
  </main>;
}
