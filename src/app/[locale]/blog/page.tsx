import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageShell } from "@/components/PageShell";
import { jsonLdString } from "@/lib/json-ld";
import { siteConfig } from "@/lib/metadata";
import { pageUrl } from "@/lib/seo";
import { blogIndexHreflangs, blogIndexUrl, formatDate, isBlogLocale, postUrl, postsFor, readingMinutes } from "@/lib/blog";

type Props = { params: Promise<{ locale: string }> };

const OG_LOCALE = { vi: "vi_VN", cs: "cs_CZ" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isBlogLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  const url = blogIndexUrl(locale);
  const title = `${t("metaTitle")} | ${siteConfig.name}`;
  const image = { url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630, alt: title };
  return {
    title: t("metaTitle"),
    description: t("metaDesc"),
    alternates: { canonical: url, languages: blogIndexHreflangs() },
    openGraph: { type: "website", siteName: siteConfig.name, locale: OG_LOCALE[locale], url, title, description: t("metaDesc"), images: [image] },
    twitter: { card: "summary_large_image", title, description: t("metaDesc"), images: [image.url] },
  };
}

/** Danh sách bài blog (chỉ vi / cs, xem BLOG_LOCALES): bài mới nhất trước. */
export default async function BlogIndex({ params }: Props) {
  const { locale } = await params;
  if (!isBlogLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const posts = postsFor(locale);
  const url = blogIndexUrl(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: pageUrl(locale, "") },
          { "@type": "ListItem", position: 2, name: t("crumb"), item: url },
        ],
      },
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: t("metaTitle"),
        description: t("metaDesc"),
        inLanguage: locale,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        blogPost: posts.map(({ post, v }) => ({
          "@type": "BlogPosting",
          headline: v.title,
          url: postUrl(locale, v.slug),
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
        })),
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <header className="bg-white pb-10 pt-12 sm:pt-16 lg:pb-14 lg:pt-20">
        <div className="x-wrap">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">{siteConfig.name}</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span aria-current="page">{t("crumb")}</span>
          </nav>
          <h1 className="x-display mt-8 max-w-[52rem] text-ink">{t("title")}</h1>
          <p className="x-lead mt-6 max-w-[42rem]">{t("lead")}</p>
        </div>
      </header>

      <section className="bg-white pb-24 lg:pb-32" aria-label={t("crumb")}>
        <div className="x-wrap">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ post, v }) => (
              <li key={post.id}>
                <Link
                  href={`/blog/${v.slug}`}
                  className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-6 transition-colors hover:border-brand-700/35 sm:p-7"
                >
                  <p className="text-[14px] tabular-nums text-muted">
                    <time dateTime={post.published}>{formatDate(post.published, locale)}</time>
                    <span className="mx-2" aria-hidden>·</span>
                    {t("readMin", { n: readingMinutes(v) })}
                  </p>
                  <h2 className="mt-4 text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{v.title}</h2>
                  <p className="x-body mt-3 line-clamp-4 flex-1">{v.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-700">
                    {t("read")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
