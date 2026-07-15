import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";

export function SiteFooter() {
  return <footer className="footer">
    <Link href="/" className="brand"><Image className="brand-icon greek-logo" src="/brand-logo-v2-normalized.png" alt="Souvlaki Taverna logo" width={54} height={54}/> <span className="brand-name">Souvlaki <b>Taverna</b></span></Link>
    <p>Authentic Greek street food, made with heart in Phnom Penh.</p>
    <div className="socials"><a href="https://www.facebook.com/profile.php?id=61586795521252" aria-label="Facebook" target="_blank"><FaFacebookF/></a><a href="#" aria-label="Instagram"><FaInstagram/></a></div>
    <div className="footer-links"><Link href="/menu">Menu</Link><Link href="/about">Our story</Link><Link href="/reviews">Reviews</Link><Link href="/contact">Contact</Link></div>
    <small>© {new Date().getFullYear()} Souvlaki Taverna. All rights reserved.</small>
  </footer>;
}
