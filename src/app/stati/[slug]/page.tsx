import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { TrackedLink } from "@/components/tracked-links";
import { getWhatsappUrl, siteConfig } from "@/config/site";
import { articleBySlug, articles, formatArticleDate } from "@/data/articles";
import { serviceBySlug } from "@/data/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug.get(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.seoTitle ?? article.title,
    description: article.metaDescription,
    alternates: {
      canonical: `/stati/${article.slug}`,
    },
    openGraph: {
      title: article.seoTitle ?? article.title,
      description: article.metaDescription,
      url: `/stati/${article.slug}`,
      type: "article",
      images: ["/opengraph-image"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug.get(slug);

  if (!article) {
    notFound();
  }

  const service = serviceBySlug.get(article.serviceSlug);
  const articleUrl = `${siteConfig.siteUrl}/stati/${article.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="section">
        <div className="container service-intro">
          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/stati">Статьи</Link>
          </nav>
          <h1>{article.title}</h1>
          <p>
            <small>{formatArticleDate(article.date)}</small>
          </p>
          <p>{article.excerpt}</p>
          {article.sections.map((section) => (
            <div key={section.heading} className="service-guide-block">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items ? (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <div className="service-guide-block">
            <h2>Нужен мастер в Алматы?</h2>
            <p>
              Выезжаем по Алматы и Алматинской области. Звоните или пишите в
              WhatsApp: {siteConfig.phoneDisplay}.
            </p>
            <div className="hero-actions">
              {service ? (
                <Link href={`/${service.slug}`} className="button button-primary">
                  Вызвать мастера: {service.shortName.toLowerCase()}
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>
              ) : null}
              <TrackedLink
                href={getWhatsappUrl()}
                event="whatsapp_click"
                label={`article_${article.slug}`}
                target="_blank"
                className="text-link"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Написать в WhatsApp
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
