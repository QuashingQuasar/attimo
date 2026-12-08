// Shared structured data for blog posts: the named author and the breadcrumb trail.

export const AUTHOR_NAME = "Gilles De Clerck";

export const AUTHOR_LD = {
  "@type": "Person",
  name: AUTHOR_NAME,
  url: "https://gillesdc.com",
  jobTitle: "Founder of ATTIMO",
  worksFor: { "@type": "Organization", name: "ATTIMO Specialty Olive Oil", url: "https://attimo-oil.com" },
  sameAs: ["https://gillesdc.com"],
};

// prefix: "" for English, "/de", "/fr", "/nl", "/dk", "/se".
export function breadcrumbJsonLd(prefix: string, title: string, url: string) {
  const home = `https://attimo-oil.com${prefix || "/"}`;
  return {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ATTIMO", item: home },
      { "@type": "ListItem", position: 2, name: "Blog", item: `https://attimo-oil.com${prefix}/blog` },
      { "@type": "ListItem", position: 3, name: title, item: url },
    ],
  };
}
