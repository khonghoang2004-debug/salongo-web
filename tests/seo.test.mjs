// Kiểm tra SEO trên bản build thật: `npm run build && npm start`, rồi `npm run test:seo`
// (BASE_URL mặc định http://localhost:3000; có thể trỏ vào bản preview để kiểm tra trước khi deploy).
import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SITE = "https://www.salongo.eu";
const LOCALES = ["vi", "en", "cs", "de"];
// Giống SITEMAP_PATHS (src/app/sitemap.ts); test sitemap bên dưới so sánh chính xác hai danh sách
const PATHS = ["", "/tinh-nang", "/phan-mem-quan-ly-salon", "/giai-phap", "/bang-gia", "/kasa", "/kasa/download", "/tai-app", "/eet-2-0", "/ve-salongo", "/faq", "/lien-he", "/website", "/privacy", "/terms", "/cookies", "/dpa", "/website-terms", "/kasa-terms"];
// Đường dẫn theo ngôn ngữ, giống pathnames trong src/i18n/routing.ts (cs/en/de dùng từ của chính ngôn ngữ đó)
const SLUGS = {
  "/tinh-nang": { cs: "/funkce", en: "/features", de: "/funktionen" },
  "/phan-mem-quan-ly-salon": { cs: "/rezervacni-system-pro-salony", en: "/salon-software", de: "/salonsoftware" },
  "/giai-phap": { cs: "/reseni", en: "/solutions", de: "/loesungen" },
  "/bang-gia": { cs: "/cenik", en: "/pricing", de: "/preise" },
  "/kasa/download": { cs: "/kasa/stahnout", en: "/kasa/download", de: "/kasa/herunterladen" },
  "/tai-app": { cs: "/stahnout", en: "/download", de: "/herunterladen" },
  "/ve-salongo": { cs: "/o-nas", en: "/about", de: "/ueber-uns" },
  "/lien-he": { cs: "/kontakt", en: "/contact", de: "/kontakt" },
  "/website": { cs: "/tvorba-webu", en: "/website", de: "/website" },
};
/** "/cs" + đường dẫn của trang đó bằng tiếng Séc ("/bang-gia" → "/cs/cenik"). */
const loc = (l, p) => `/${l}${SLUGS[p]?.[l] ?? p}`;
const PRIMARY = { headers: { host: "www.salongo.eu" } };
// Đổi header Host chỉ có ý nghĩa với server chạy local (trên Vercel, Host chọn project khác)
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)/.test(BASE);

// node:http thay cho fetch: fetch không cho đổi header Host (cần để giả lập www.salongo.eu / *.vercel.app)
const get = (path, init = {}) =>
  new Promise((resolve, reject) => {
    const req = (BASE.startsWith("https:") ? https : http).request(BASE + path, { headers: init.headers ?? {} }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (c) => (body += c));
      res.on("end", () =>
        resolve({ status: res.statusCode, headers: { get: (k) => res.headers[k.toLowerCase()] ?? null }, text: async () => body })
      );
    });
    req.on("error", reject);
    req.end();
  });
const head = async (path) => (await (await get(path, PRIMARY)).text()).split("</head>")[0];
const attr = (html, re) => (html.match(re) || [])[1];

test("sitemap: mọi trang × 4 ngôn ngữ, URL tuyệt đối www, hreflang đủ, không lastmod giả", async () => {
  const xml = await (await get("/sitemap.xml", PRIMARY)).text();
  const all = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  // Bài blog chỉ có ở một số ngôn ngữ (src/lib/blog.ts), hreflang riêng: kiểm tra riêng bên dưới
  const isBlog = (u) => /^https:\/\/www\.salongo\.eu\/[a-z]{2}\/blog(\/|$)/.test(u);
  const locs = all.filter((u) => !isBlog(u));
  const expected = LOCALES.flatMap((l) => PATHS.map((p) => SITE + loc(l, p)));
  assert.deepEqual([...locs].sort(), [...expected].sort());
  assert.ok(all.some(isBlog), "sitemap có trang blog");
  for (const block of xml.split("<url>").slice(1)) {
    // Bài blog có ngày đăng thật nên được có lastmod; các trang khác không ghi lastmod giả
    if (isBlog(attr(block, /<loc>([^<]+)<\/loc>/))) continue;
    assert.equal(block.includes("<lastmod>"), false);
    const langs = [...block.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(langs.sort(), [...LOCALES, "sk", "x-default"].sort());
  }
});

test("robots.txt: cho phép thu thập, chỉ sitemap của www", async () => {
  const txt = await (await get("/robots.txt", PRIMARY)).text();
  assert.match(txt, /User-Agent: \*\nAllow: \//);
  assert.doesNotMatch(txt, /Disallow: \/\n/);
  assert.match(txt, new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
});

test("mỗi trang: 200, canonical tự trỏ về chính nó, hreflang hai chiều, lang đúng, một H1, không noindex", async () => {
  for (const l of LOCALES) {
    for (const p of PATHS) {
      const u = loc(l, p);
      const res = await get(u, PRIMARY);
      assert.equal(res.status, 200, u);
      assert.equal(res.headers.get("x-robots-tag"), null, `${u} x-robots-tag`);
      assert.doesNotMatch(res.headers.get("link") ?? "", /hreflang/, `${u} Link header hreflang`);
      const html = await res.text();
      const h = html.split("</head>")[0];
      assert.equal(attr(h, /<link rel="canonical" href="([^"]+)"/), SITE + u, `${u} canonical`);
      for (const other of LOCALES) {
        assert.equal(attr(h, new RegExp(`hrefLang="${other}" href="([^"]+)"`)), SITE + loc(other, p), `${u} hreflang ${other}`);
      }
      // sk → bản tiếng Séc (chưa có tiếng Slovakia), x-default → tiếng Anh (src/lib/seo.ts)
      assert.equal(attr(h, /hrefLang="sk" href="([^"]+)"/), SITE + loc("cs", p), `${u} hreflang sk`);
      assert.equal(attr(h, /hrefLang="x-default" href="([^"]+)"/), SITE + loc("en", p), `${u} x-default`);
      assert.equal(attr(html, /<html[^>]*\slang="([^"]+)"/), l);
      assert.doesNotMatch(h, /<meta name="robots" content="[^"]*noindex/);
      assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${u} h1`);
      assert.ok(attr(h, /<title>([^<]+)<\/title>/), `${u} title`);
      assert.ok(attr(h, /<meta name="description" content="([^"]+)"/), `${u} description`);
    }
  }
});

test("tiêu đề và mô tả không trùng nhau trong cùng ngôn ngữ", async () => {
  for (const l of LOCALES) {
    const titles = new Set(), descs = new Set();
    for (const p of PATHS) {
      const h = await head(loc(l, p));
      titles.add(attr(h, /<title>([^<]+)<\/title>/));
      descs.add(attr(h, /<meta name="description" content="([^"]+)"/));
    }
    assert.equal(titles.size, PATHS.length, `${l} titles`);
    assert.equal(descs.size, PATHS.length, `${l} descriptions`);
  }
});

test("JSON-LD hợp lệ; Organization/WebSite/SoftwareApplication có @id cố định, không có đánh giá giả", async () => {
  for (const l of LOCALES) {
    const html = await (await get(`/${l}`, PRIMARY)).text();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const nodes = blocks.flatMap((b) => b["@graph"] ?? [b]);
    const byType = (t) => nodes.find((n) => n["@type"] === t);
    assert.equal(byType("Organization")["@id"], `${SITE}/#organization`);
    assert.equal(byType("SoftwareApplication")["@id"], `${SITE}/#software`);
    assert.ok(byType("WebSite"));
    assert.equal(html.includes("aggregateRating"), false);
  }
});

test("404: trả 404 và chỉ có noindex", async () => {
  const res = await get("/vi/khong-ton-tai", PRIMARY);
  assert.equal(res.status, 404);
  const h = (await res.text()).split("</head>")[0];
  const robots = [...h.matchAll(/<meta name="robots" content="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(robots, ["noindex"]);
  assert.doesNotMatch(h, /rel="canonical"/);
});

test("chuyển hướng: / và trang thiếu ngôn ngữ về /vi, dấu / cuối bị bỏ", async () => {
  const root = await get("/", PRIMARY);
  assert.equal(root.status, 308, "/ phải chuyển hướng vĩnh viễn");
  assert.equal(root.headers.get("location"), "/vi");
  assert.equal((await get("/tinh-nang", PRIMARY)).headers.get("location"), "/vi/tinh-nang");
  const slash = await get("/vi/", PRIMARY);
  assert.equal(slash.status, 308);
  assert.equal(slash.headers.get("location"), "/vi");
});

test("domain khác www.salongo.eu (vd. *.vercel.app) nhận X-Robots-Tag: noindex", { skip: !LOCAL && "chỉ chạy local" }, async () => {
  for (const host of ["salongo-web.vercel.app", "salongo.eu", "www.salongo.eu.example.com"]) {
    for (const p of ["/vi", "/robots.txt", "/sitemap.xml"]) {
      const res = await get(p, { headers: { host } });
      assert.equal(res.headers.get("x-robots-tag"), "noindex", `${host}${p}`);
    }
  }
  assert.equal((await get("/vi", PRIMARY)).headers.get("x-robots-tag"), null);
});

test("trang Về SalonGo có link trong trang (không còn mồ côi)", async () => {
  const html = await (await get("/cs", PRIMARY)).text();
  assert.match(html, /href="\/cs\/o-nas"/);
});

test("demo website mẫu: noindex, không canonical, không có trong sitemap", async () => {
  for (const p of ["/vi/website/mau/ivelle-nail", "/cs/website/mau/brass-barber/dich-vu"]) {
    const res = await get(p, PRIMARY);
    assert.equal(res.status, 200, p);
    const h = (await res.text()).split("</head>")[0];
    assert.match(h, /<meta name="robots" content="noindex, follow"/, p);
    assert.doesNotMatch(h, /rel="canonical"/, p);
  }
  const xml = await (await get("/sitemap.xml", PRIMARY)).text();
  assert.equal(xml.includes("/website/mau/"), false);
});

test("FAQ: mọi câu trả lời có sẵn trong HTML (không chỉ khi bấm mở), số câu khớp FAQPage", async () => {
  for (const path of ["/vi/faq", "/cs/faq", "/vi/bang-gia"]) {
    const html = await (await get(path, PRIMARY)).text();
    // Hai kiểu đang dùng: <details><summary> (nội dung đóng vẫn nằm trong HTML) hoặc nút aria-controls + vùng có id
    const details = (html.match(/<details[\s>]/g) ?? []).length;
    const buttons = (html.match(/aria-controls="[a-z-]*faq-a[a-z-]*\d+"/g) ?? []).length;
    const panels = (html.match(/id="[a-z-]*faq-a[a-z-]*\d+"/g) ?? []).length;
    const shown = details || panels;
    assert.ok(shown >= 5, `${path}: ${shown} câu`);
    if (!details) assert.equal(panels, buttons, path);
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1]))
      .flatMap((b) => b["@graph"] ?? [b])
      .find((n) => n["@type"] === "FAQPage");
    assert.ok(ld, `${path}: thiếu FAQPage`);
    assert.equal(ld.mainEntity.length, shown, `${path}: FAQPage khác số câu đang hiện`);
  }
});

// Trang /cs, /en, /de mà còn chữ tiếng Việt thì Google coi là bản sao của /vi (và người Séc không hiểu):
// H1 và H2 của mỗi ngôn ngữ phải khác bản tiếng Việt, và không chứa dấu chỉ có trong tiếng Việt.
const VI_ONLY = /[ăắằẳẵặđơớờởỡợưứừửữựạảấầẩẫậẹẻẽếềểễệỉịọỏốồổỗộụủỹỳỷỵ]/i;
const headings = (html) =>
  [...html.matchAll(/<h([12])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => m[2].replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, " ").trim());
test("cs/en/de: tiêu đề H1/H2 đã dịch (không còn tiếng Việt)", async () => {
  for (const p of PATHS.filter((x) => !["/privacy", "/terms", "/cookies", "/dpa", "/website-terms", "/kasa-terms"].includes(x))) {
    const vi = headings(await (await get(`/vi${p}`, PRIMARY)).text());
    for (const l of ["cs", "en", "de"]) {
      const hs = headings(await (await get(`/${l}${p}`, PRIMARY)).text());
      // /kasa: H1 is the product name "SalonGo Kasa", the same in every language
      if (p !== "/kasa") assert.notEqual(hs[0], vi[0], `/${l}${p}: H1 giống bản tiếng Việt`);
      const left = hs.filter((h) => VI_ONLY.test(h));
      assert.deepEqual(left, [], `/${l}${p}: còn tiêu đề tiếng Việt`);
    }
  }
});

test("llms.txt: có thông tin thực thể và link tới các trang chính", async () => {
  const res = await get("/llms.txt", PRIMARY);
  assert.equal(res.status, 200);
  const txt = await res.text();
  for (const s of ["# SalonGo", "30241464", "salongosupport@gmail.com", "EET 2.0", `${SITE}/cs`, `${SITE}/vi`, `${SITE}/sitemap.xml`]) {
    assert.ok(txt.includes(s), `llms.txt thiếu ${s}`);
  }
});

test("header bảo mật: CSP không có unsafe-eval, không cho nhúng iframe, HSTS, nosniff…", async () => {
  for (const p of ["/vi", "/en/bang-gia", "/cs/website/mau/ivelle-nail", "/robots.txt", "/api/download/linux"]) {
    const res = await get(p, PRIMARY);
    const csp = res.headers.get("content-security-policy") ?? "";
    assert.match(csp, /default-src 'self'/, p);
    assert.match(csp, /frame-ancestors 'none'/, p);
    assert.match(csp, /object-src 'none'/, p);
    assert.match(csp, /base-uri 'self'/, p);
    assert.doesNotMatch(csp, /unsafe-eval/, p);
    assert.match(res.headers.get("strict-transport-security") ?? "", /max-age=\d{8,}/, p);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff", p);
    assert.equal(res.headers.get("x-frame-options"), "DENY", p);
    assert.equal(res.headers.get("referrer-policy"), "strict-origin-when-cross-origin", p);
    assert.match(res.headers.get("permissions-policy") ?? "", /camera=\(\)/, p);
    assert.equal(res.headers.get("x-powered-by"), null, p);
  }
});

test("JSON-LD trên mọi trang: parse được, không có '<' thô trong script", async () => {
  for (const l of LOCALES) {
    for (const p of PATHS) {
      const html = await (await get(`/${l}${p}`, PRIMARY)).text();
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        assert.doesNotThrow(() => JSON.parse(m[1]), `/${l}${p}`);
      }
    }
  }
});

test("chuyển hướng ngôn ngữ không bao giờ ra domain khác (//evil, \\evil, %2F%2F…)", async () => {
  for (const p of ["//evil.example", "//evil", "/\\evil.example", "/%5Cevil.example", "/%2F%2Fevil.example", "/%2f%2fevil", "/vi//evil.example", "/foo%0d%0aSet-Cookie:%20x=1"]) {
    const res = await get(p, PRIMARY);
    const loc = res.headers.get("location");
    if (loc === null) continue;
    assert.ok(loc.startsWith("/") && !loc.startsWith("//") && !loc.startsWith("/\\"), `${p} -> ${loc}`);
    assert.equal(res.headers.get("set-cookie")?.includes("x=1") ?? false, false, p);
  }
});

test("API: download chỉ ra github.com của repo, os lạ 404; revalidate chỉ POST và cần secret", async () => {
  for (const os of ["windows", "mac"]) {
    const res = await get(`/api/download/${os}`, PRIMARY);
    assert.equal(res.status, 302, os);
    assert.match(res.headers.get("location"), /^https:\/\/github\.com\/khonghoang2004-debug\/salongo-desktop-releases\/releases\//, os);
  }
  for (const os of ["linux", "toString", "constructor", "__proto__", "..%2F..%2Frevalidate"]) {
    assert.equal((await get(`/api/download/${os}`, PRIMARY)).status, 404, os);
  }
  assert.equal((await get("/api/revalidate", PRIMARY)).status, 405);
  const post = (headers) =>
    new Promise((resolve, reject) => {
      const req = (BASE.startsWith("https:") ? https : http).request(BASE + "/api/revalidate", { method: "POST", headers }, (res) => {
        res.resume();
        res.on("end", () => resolve({ status: res.statusCode, cache: res.headers["cache-control"] }));
      });
      req.on("error", reject);
      req.end();
    });
  for (const auth of [undefined, "Bearer ", "Bearer wrong", "wrong"]) {
    const r = await post(auth ? { authorization: auth } : {});
    assert.ok(r.status === 401 || r.status === 503, `${auth} -> ${r.status}`);
    assert.equal(r.cache, "no-store");
  }
});
