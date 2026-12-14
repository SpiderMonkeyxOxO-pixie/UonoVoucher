import { useEffect } from 'react';

const SITE_URL = 'https://uonovoucher.com';

interface StructuredDataProps {
  id: string;
  breadcrumb?: { name: string; path: string }[];
  faq?: { question: string; answer: string }[];
  itemList?: { name: string; path: string }[];
  article?: {
    headline: string;
    description: string;
    path: string;
    datePublished: string;
    dateModified: string;
    image?: string;
  };
}

export function StructuredData({ id, breadcrumb, faq, itemList, article }: StructuredDataProps) {
  useEffect(() => {
    const scripts: HTMLScriptElement[] = [];

    // Prerendered pages already contain these scripts. Remove them first so they are not duplicated.
    for (const part of ['breadcrumb', 'faq', 'itemlist', 'article']) {
      document.getElementById(`${id}-${part}`)?.remove();
    }

    if (breadcrumb && breadcrumb.length > 0) {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = `${id}-breadcrumb`;
      el.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumb.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      });
      document.head.appendChild(el);
      scripts.push(el);
    }

    if (faq && faq.length > 0) {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = `${id}-faq`;
      el.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
      document.head.appendChild(el);
      scripts.push(el);
    }

    if (itemList && itemList.length > 0) {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = `${id}-itemlist`;
      el.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: itemList.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: `${SITE_URL}${item.path}`,
        })),
      });
      document.head.appendChild(el);
      scripts.push(el);
    }

    if (article) {
      const org = { '@type': 'Organization', name: 'UonoVoucher', url: `${SITE_URL}/` };
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = `${id}-article`;
      el.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.headline,
        description: article.description,
        ...(article.image && { image: `${SITE_URL}${article.image}` }),
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        author: org,
        publisher: org,
        mainEntityOfPage: `${SITE_URL}${article.path}`,
      });
      document.head.appendChild(el);
      scripts.push(el);
    }

    return () => {
      scripts.forEach((el) => el.remove());
    };
  }, [id, breadcrumb, faq, itemList, article]);

  return null;
}
