import "./globals.css";

export const metadata = {
  title: "Kappadox — Software that removes work",
  description:
    "Kappadox builds practical automation, AI agents, integrations and custom software for repetitive business processes.",
  metadataBase: new URL("https://kappadox.com"),
  openGraph: {
    title: "Kappadox — Software that removes work",
    description:
      "Automation, AI agents, integrations and custom software built around real business problems.",
    url: "https://kappadox.com",
    siteName: "Kappadox",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
