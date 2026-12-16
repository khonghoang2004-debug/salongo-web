import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageShell } from "@/components/PageShell";
import { PostBody } from "@/components/blog/PostBody";
import { RichText, plainText } from "@/components/blog/RichText";
import { jsonLdString } from "@/lib/json-ld";
import { siteConfig } from "@/lib/metadata";
import { pageUrl } from "@/lib/seo";
import { SIGNUP_URL, appLink } from "@/lib/app-links";
import {
  BLOG_LOCALES,
  blogIndexUrl,
  findPost,
  formatDate,
  isBlogLocale,
  postHreflangs,
  postUrl,
  postsFor,
  readingMinutes,
} from "@/lib/blog";

type Props = { params: Promise<{ locale: string; slug: string }> };

const OG_LOCALE = { vi: "vi_VN", cs: "cs_CZ" } as const;

// Trả đủ locale + slug: dựa vào params của layout cha thì bản build không tạo bài nào (dev vẫn chạy, production 404).
export function generateStaticParams() {
  return BLOG_LOCALES.flatMap((locale) => postsFor(locale).map(({ v }) => ({ locale, slug: v.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = isBlogLocale(locale) ? findPost(locale, slug) : null;
  if (!found) return {};
  const { post, v } = found;
  const url = postUrl(locale, v.slug);
  const title = v.seoTitle ?? v.title;
  const image = { url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title }, // no " | SalonGo": Google cuts titles after about 60 characters
    description: v.description,
    alternates: { canonical: url, languages: postHreflangs(post) },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: OG_LOCALE[locale as keyof typeof OG_LOCALE],
      url,
      title,
      description: v.description,
      images: [image],
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
    },
    twitter: { card: "summary_large_image", title, description: v.description, images: [image.url] },
  };
}

/**
 * Một bài blog: breadcrumb, H1, ngày + thời gian đọc, đoạn trả lời nhanh (lead), mục lục, thân bài, hỏi đáp
 * (FAQPage), bài liên quan, lời kêu gọi dùng thử. JSON-LD: BlogPosting + BreadcrumbList (+ FAQPage).
 */
export default async function BlogPost({ params }: Props) {
  const { locale, slug } = await params;
  const found = isBlogLocale(locale) ? findPost(locale, slug) : null;
  if (!found) notFound();
  setRequestLocale(locale);
  const { post, v } = found;
  const t = await getTranslations("blog");
  const tNav = await getTranslations("site.nav");
  const url = postUrl(locale, v.slug);
  const toc = v.body.filter((b): b is Extract<typeof b, { t: "h2" }> => b.t === "h2");
  const related = postsFor(locale).filter((r) => r.post.id !== post.id).slice(0, 2);
  const otherLangs = BLOG_LOCALES.filter((l) => l !== locale && post.versions[l]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: pageUrl(locale, "") },
          { "@type": "ListItem", position: 2, name: t("crumb"), item: blogIndexUrl(locale) },
          { "@type": "ListItem", position: 3, name: v.title, item: url },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: v.title,
        description: v.description,
        abstract: plainText(v.lead),
        inLanguage: locale,
        datePublished: post.published,
        dateModified: post.updated ?? post.published,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        author: { "@id": `${siteConfig.url}/#organization` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        isPartOf: { "@id": `${blogIndexUrl(locale)}#blog` },
        about: { "@id": `${siteConfig.url}/#software` },
      },
      ...(v.faq?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
            },
          ]
        : []),
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <article>
        <header className="bg-white pb-8 pt-12 sm:pt-16 lg:pt-20">
          <div className="x-wrap">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <Link href="/" className="hover:text-ink">{siteConfig.name}</Link>
              <span className="mx-2" aria-hidden>/</span>
              <Link href="/blog" className="hover:text-ink">{t("crumb")}</Link>
            </nav>
            <h1 className="x-title mt-8 max-w-[48rem] !text-[clamp(2rem,1.3rem+2.4vw,3.2rem)] text-ink">{v.title}</h1>
            <p className="mt-5 text-[15px] tabular-nums text-muted">
              {post.updated ? t("updated") : t("published")} <time dateTime={post.updated ?? post.published}>{formatDate(post.updated ?? post.published, locale)}</time>
              <span className="mx-2" aria-hidden>·</span>
              {t("readMin", { n: readingMinutes(v) })}
              <span className="mx-2" aria-hidden>·</span>
              {siteConfig.name}
            </p>
          </div>
        </header>

        <div className="bg-white pb-20 lg:pb-28">
          <div className="x-wrap grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-8">
              <p className="rounded-2xl bg-porcelain px-5 py-5 text-[1.125rem] leading-[1.7] text-ink sm:px-7 sm:py-6 sm:text-[1.1875rem]">
                <RichText text={v.lead} />
              </p>
              <div className="mt-10">
                <PostBody blocks={v.body} />
              </div>

              {v.faq?.length ? (
                <section className="mt-16" aria-labelledby="faq">
                  <h2 id="faq" className="x-title scroll-mt-28 text-ink">{t("faq")}</h2>
                  <div className="mt-6 border-t border-line">
                    {v.faq.map((f, i) => (
                      <details key={i} className="group border-b border-line">
                        <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                          <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">{f.q}</h3>
                          <Plus className="size-5 shrink-0 text-ink/50 transition-transform duration-200 group-open:rotate-45" aria-hidden />
                        </summary>
                        <p className="x-body pb-5"><RichText text={f.a} /></p>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}

              <p className="mt-10 text-sm leading-relaxed text-muted">{t("disclaimer")}</p>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-8 lg:sticky lg:top-28">
                {toc.length > 2 && (
                  <nav aria-label={t("toc")} className="hidden lg:block">
                    <p className="x-kicker">{t("toc")}</p>
                    <ol className="mt-4 space-y-1 border-l border-line">
                      {toc.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[15px] leading-snug text-muted transition-colors hover:border-brand-700 hover:text-ink">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="x-panel bg-brand-800 px-6 py-7 text-white">
                  <p className="text-[1.15rem] font-semibold leading-snug tracking-[-0.015em]">{t("ctaTitle")}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/75">{tNav("trialLine")}</p>
                  <div className="mt-5 flex flex-col gap-3">
                    <a href={appLink(SIGNUP_URL, locale)} className="x-btn-onDark">{tNav("cta")}</a>
                    <Link href="/eet-2-0" className="x-btn-ghostDark">{t("ctaEet")}</Link>
                  </div>
                </div>
                {otherLangs.length > 0 && (
                  <p className="text-[14px] text-muted">
                    {t("alsoIn")}{" "}
                    {otherLangs.map((l, i) => (
                      <span key={l}>
                        {i > 0 && ", "}
                        <Link href={`/blog/${post.versions[l]!.slug}`} locale={l} hrefLang={l} lang={l} className="x-link">
                          {l === "cs" ? "Čeština" : "Tiếng Việt"}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-porcelain py-16 lg:py-24" aria-labelledby="related">
          <div className="x-wrap">
            <h2 id="related" className="x-title text-ink">{t("related")}</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map(({ post: r, v: rv }) => (
                <li key={r.id}>
                  <Link href={`/blog/${rv.slug}`} className="block h-full rounded-[22px] border border-line bg-white p-6 transition-colors hover:border-brand-700/35 sm:p-7">
                    <p className="text-[14px] tabular-nums text-muted">{formatDate(r.published, locale)}</p>
                    <h3 className="mt-3 text-[1.2rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{rv.title}</h3>
                    <p className="x-body mt-2 line-clamp-3">{rv.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link href="/blog" className="x-link text-[15px] font-semibold">{t("all")}</Link>
            </p>
          </div>
        </section>
      )}
    </PageShell>
  );
}
