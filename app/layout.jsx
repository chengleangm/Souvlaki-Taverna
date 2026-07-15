import "./globals.css";
import "./pages.css";
import "./brand-theme.css";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata = {
  title: "Souvlaki Taverna | Authentic Greek Food in Phnom Penh",
  description: "Authentic Greek souvlaki, gyros, fresh pita and homemade dips in Sen Sok, Phnom Penh.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/></body></html>;
}
