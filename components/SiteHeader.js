"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/sector-publico", label: "Sector público" },
  { href: "/empresas", label: "Empresas" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="KappaDox, inicio">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span>KappaDox</span>
        </Link>

        <nav className="nav" aria-label="Navegación principal">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
  );
}
