"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const links = [["Home", "/"], ["Menu", "/menu"], ["About us", "/about"], ["Reviews", "/reviews"], ["Contact", "/contact"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="nav-wrap">
    <Link href="/" className="brand"><Image className="brand-icon greek-logo" src="/brand-logo-v2-normalized.png" alt="Souvlaki Taverna logo" width={46} height={46} priority/> <span className="brand-name">Souvlaki <b>Taverna</b></span></Link>
    <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
      {links.map(([label, href]) => <Link className={pathname === href ? "active" : ""} key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <a className="nav-cta" href="tel:+85512359958">Call to order</a>
    <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <FaXmark/> : <FaBars/>}</button>
  </header>;
}
