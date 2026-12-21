import { site } from "@/lib/site";

export default function sitemap() {
  return ["", "/sector-publico", "/empresas"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
