"use client";

import Image from "next/image";
import GiftBuilder from "@/components/GiftBuilder";
import LineButton, { LineIcon } from "@/components/LineButton";
import SocialLinks from "@/components/SocialLinks";
import { BRAND_SITE_URL, LINE_ADD_URL, LINE_ID } from "@/lib/data";
import { LangToggle, useLang } from "@/lib/i18n";

const highlightStyle = [
  { icon: "/images/ci/icon-highfive.png", color: "bg-sun" },
  { icon: "/images/ci/icon-flower.png", color: "bg-sky" },
  { icon: "/images/ci/icon-leaf.png", color: "bg-rose" },
];

const audienceIcons = [
  "/images/ci/icon-friends.png",
  "/images/ci/icon-clover.png",
  "/images/ci/icon-dance.png",
  "/images/ci/icon-apple.png",
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo inline-flex flex-col ${className}`}>
      <span className="flex items-start">
        COSMOS
        <span className="logo-amp">&amp;</span>
      </span>
      <span>HARMONY</span>
    </span>
  );
}

export default function HomeContent() {
  const { t } = useLang();
  return (
    <main className="overflow-x-clip">
      {/* แถบบน */}
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-mist/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <a href="#top" className="text-[17px] sm:text-xl" aria-label={t.homeLabel}>
            <Logo />
          </a>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#gifts" className="hover:underline">{t.nav.gifts}</a>
            <a href="#fabrics" className="hover:underline">{t.nav.fabrics}</a>
            <a href="#faq" className="hover:underline">{t.nav.faq}</a>
            <a href="#contact" className="hover:underline">{t.nav.contact}</a>
            <a href={BRAND_SITE_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {t.nav.site} ↗
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <LangToggle />
            <LineButton size="sm" label={t.lineCta} />
          </div>
        </div>
      </header>

      {/* ส่วนหัว */}
      <section id="top" className="relative px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="brand-caps text-xs text-ink-soft">Corporate &amp; Special Occasion Gifts</p>
            <h1 className="mt-4 text-hero font-bold">
              {t.hero.line1}
              <br />
              {t.hero.line2}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">{t.hero.highlight}</span>
                <span aria-hidden className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-sun sm:h-4" />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lead text-ink-soft">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LineButton label={t.lineCta} />
              <a
                href="#gifts"
                className="rounded-full border-2 border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-paper"
              >
                {t.hero.secondary}
              </a>
            </div>
            <p className="hand mt-8 text-3xl text-ink-soft">Discover the Universe Within You</p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="stamp rotate-2">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gifts/gift-f-wrap.jpg"
                  alt={t.hero.imgMain}
                  fill
                  preload
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-8 -left-2 w-36 -rotate-6 sm:w-44">
              <div className="stamp [--edge:var(--sky)]">
                <div className="relative aspect-square">
                  <Image
                    src="/images/gifts/gift-g-wrap.jpg"
                    alt={t.hero.imgSmall}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <Image
              src="/images/ci/icon-star.png"
              alt=""
              width={72}
              height={72}
              className="absolute -right-2 -top-6 h-14 w-14 rotate-12 sm:h-18 sm:w-18"
            />
          </div>
        </div>
      </section>

      <div className="zigzag" aria-hidden />

      {/* จุดเด่น */}
      <section className="bg-paper px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="brand-caps text-xs text-ink-soft">Why Cosmos &amp; Harmony</p>
          <h2 className="mt-2 max-w-2xl text-title font-bold">{t.why.title}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.why.items.map((h, i) => (
              <div key={i} className="rounded-2xl border-2 border-ink p-6">
                <div className={`grid h-16 w-16 place-items-center rounded-full ${highlightStyle[i].color}`}>
                  <Image src={highlightStyle[i].icon} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{h.title}</h3>
                <p className="mt-2 text-ink-soft">{h.body}</p>
              </div>
            ))}
          </div>

          {/* ขั้นตอน */}
          <div className="mt-16 rounded-3xl bg-ink p-6 text-paper sm:p-10">
            <p className="hand text-4xl text-sun">Make it yours</p>
            <h3 className="mt-1 text-2xl font-bold">{t.why.stepsTitle}</h3>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.why.steps.map((s, i) => (
                <li key={i} className="flex gap-4 lg:flex-col">
                  <span className="brand-caps grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tomato text-lg tracking-normal">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="text-sm text-paper/70">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* สินค้า + เลือกลายผ้า */}
      <GiftBuilder />

      {/* เหมาะกับใคร */}
      <section className="bg-paper px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="brand-caps text-xs text-ink-soft">Gifts for every occasion</p>
          <h2 className="mt-2 text-title font-bold">{t.audience.title}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.audience.items.map((a, i) => (
              <div key={i} className="flex gap-4 rounded-2xl bg-mist p-5">
                <Image
                  src={audienceIcons[i]}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <h3 className="font-bold">{a.title}</h3>
                  <p className="text-sm text-ink-soft">{a.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* เรื่องของแบรนด์ */}
      <section className="bg-sun px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-paper">
            <Image
              src="/images/ci/stamps.jpg"
              alt={t.brand.imgAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-3"
            />
          </div>
          <div>
            <p className="hand text-4xl">I love life · Be yourself · Love others</p>
            <h2 className="mt-4 text-title font-bold">{t.brand.title}</h2>
            <p className="mt-4 text-lead">{t.brand.lead}</p>
            <p className="mt-4 text-ink/80">{t.brand.body}</p>
          </div>
        </div>
      </section>

      {/* คำถามที่พบบ่อย */}
      <section id="faq" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="brand-caps text-xs text-ink-soft">FAQ</p>
          <h2 className="mt-2 text-title font-bold">{t.faq.title}</h2>
          <div className="mt-8 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
            {t.faq.items.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ติดต่อเรา */}
      <section id="contact" className="scroll-mt-20 bg-sand px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hand text-4xl">Let&apos;s make a gift together</p>
          <h2 className="mt-2 text-title font-bold">{t.contact.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lead">{t.contact.body}</p>
          <div className="mt-8 flex justify-center">
            <LineButton label={t.lineCta} />
          </div>
          <a
            href={LINE_ADD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2 font-semibold"
          >
            <LineIcon className="h-5 w-5 text-line" />
            LINE: {LINE_ID}
          </a>
          <div className="mt-4 flex justify-center">
            <SocialLinks />
          </div>
          <p className="mt-6 text-sm">
            {t.contact.more}{" "}
            <a href={BRAND_SITE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              cosmosandharmony.com
            </a>
          </p>
        </div>
      </section>

      {/* ส่วนท้าย */}
      <footer className="bg-ink px-5 py-12 text-paper sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Logo className="text-2xl" />
            <p className="hand mt-3 text-2xl text-sun">Discover the Universe Within You</p>
          </div>
          <div className="text-sm text-paper/70">
            <p>
              LINE:{" "}
              <a href={LINE_ADD_URL} target="_blank" rel="noopener noreferrer" className="underline">
                {LINE_ID}
              </a>
            </p>
            <div className="mt-3">
              <SocialLinks variant="dark" />
            </div>
            <p className="mt-3">
              {t.footer.all}{" "}
              <a href={BRAND_SITE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                cosmosandharmony.com
              </a>
            </p>
            <p className="mt-1">© 2026 Cosmos &amp; Harmony</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
