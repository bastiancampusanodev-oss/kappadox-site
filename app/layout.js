import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://kappadox.com"),
  title: "Kappadox — Complex work, made simple",
  description:
    "Kappadox turns business problems into practical software, automation and AI systems that reduce repetitive work and simplify complex tasks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kappadox — Complex work, made simple",
    description:
      "Practical software, automation and AI systems for small and mid-sized businesses.",
    url: "https://kappadox.com",
    siteName: "Kappadox",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Kappadox — Complex work, made simple",
    description:
      "Practical software, automation and AI systems for small and mid-sized businesses.",
  },
  robots: {
    index: true,
    follow: true,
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
