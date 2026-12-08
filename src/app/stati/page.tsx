import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { articles, formatArticleDate } from "@/data/articles";

export const metadata: Metadata = {
  title: "Статьи о ремонте бытовой и коммерческой техники",
  description:
    "Полезные статьи от мастеров MasterTut: почему ломается техника, что можно проверить самому и когда вызывать мастера в Алматы.",
  alternates: {
    canonical: "/stati",
  },
};

export default function ArticlesPage() {
  return (
    <section className="section">
      <div className="container service-intro">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Статьи</span>
        </nav>
        <h1>Статьи о ремонте техники</h1>
        <p>
          Разбираем частые поломки бытовой и ресторанной техники: причины, что
          можно проверить самому и когда пора вызывать мастера.
        </p>
        {articles.map((article) => (
          <div key={article.slug} className="service-guide-block">
            <h2>
              <Link href={`/stati/${article.slug}`}>{article.title}</Link>
            </h2>
            <p>
              <small>{formatArticleDate(article.date)}</small>
            </p>
            <p>{article.excerpt}</p>
            <Link href={`/stati/${article.slug}`} className="text-link">
              Читать статью
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
