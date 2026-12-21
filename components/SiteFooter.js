import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <strong>{site.legalName}</strong>
          <br />
          RUT {site.rut}
          <br />
          {site.address}
        </p>
        <nav aria-label="Pie de página">
          <Link href="/sector-publico">Sector público</Link>
          <Link href="/empresas">Empresas</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </nav>
      </div>
    </footer>
  );
}
