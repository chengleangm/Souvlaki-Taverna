export default function manifest() {
  return {
    name: "Souvlaki Taverna",
    short_name: "Souvlaki",
    description: "Authentic Greek food in Sen Sok, Phnom Penh.",
    start_url: "/",
    display: "standalone",
    background_color: "#050b1d",
    theme_color: "#2454c6",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
