"use client";

import Image from "next/image";
import { useState } from "react";
import { BRAND_SITE_URL, fabrics, formatPrice, giftSets, LINE_ADD_URL, type GiftSet } from "@/lib/data";
import { itemText, useLang } from "@/lib/i18n";
import LineButton from "./LineButton";

function GiftCard({
  gift,
  selected,
  onSelect,
}: {
  gift: GiftSet;
  selected: boolean;
  onSelect: () => void;
}) {
  const [view, setView] = useState(0);
  const [open, setOpen] = useState(false);
  const { t, lang } = useLang();
  const label = (k: "wrap" | "box") => (k === "wrap" ? t.gifts.wrap : t.gifts.box);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border-2 bg-paper transition ${
        selected ? "border-tomato shadow-[0_6px_0_var(--tomato)]" : "border-ink/10"
      }`}
    >
      <div className="relative aspect-square bg-sand-soft">
        <Image
          src={gift.images[view].src}
          alt={`${gift.name} (${label(gift.images[view].kind)})`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {gift.images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex gap-1 rounded-full bg-paper/90 p-1 text-xs">
            {gift.images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={view === i}
                className={`rounded-full px-3 py-1 font-medium transition ${
                  view === i ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                {label(im.kind)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-end justify-between gap-3 border-b-2 border-dashed border-ink/15 pb-3">
          <h3 className="text-xl font-bold leading-snug">{gift.name}</h3>
          <p className="shrink-0 text-2xl font-bold leading-none text-tomato">
            ฿{formatPrice(gift.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex items-center justify-between rounded-xl bg-mist px-4 py-2.5 text-sm font-semibold transition hover:bg-sand-soft"
        >
          {t.gifts.details(gift.items.length)}
          <span aria-hidden className={`transition ${open ? "rotate-180" : ""}`}>▾</span>
        </button>
        {open && (
          <ul className="space-y-1 text-sm text-ink-soft">
            {gift.items.map((it) => (
              <li key={it} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                <span>{itemText(it, lang)}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-ink-soft">{t.gifts.boxSize} {gift.size}</p>
        <button
          type="button"
          onClick={onSelect}
          className={`mt-auto rounded-full border-2 border-ink px-4 py-2.5 font-semibold transition ${
            selected ? "bg-ink text-paper" : "hover:bg-sun"
          }`}
        >
          {selected ? t.gifts.chosen : t.gifts.choose}
        </button>
      </div>
    </article>
  );
}

export default function GiftBuilder() {
  const [giftCode, setGiftCode] = useState<string | null>(null);
  const [fabricId, setFabricId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const { t, lang } = useLang();
  const S = t.summary;
  const fabricName = (f: (typeof fabrics)[number]) => (lang === "en" ? f.nameEn : f.name);
  const fabricType = (f: (typeof fabrics)[number]) => (lang === "en" ? f.typeEn : f.type);

  const gift = giftSets.find((g) => g.code === giftCode) ?? null;
  const fabric = fabrics.find((f) => f.id === fabricId) ?? null;

  const message = [
    S.msgIntro,
    `${S.msgSet}: ${gift ? `${gift.name} (${formatPrice(gift.price)} ${S.baht})` : S.none}`,
    `${S.msgFabric}: ${fabric ? `${fabricName(fabric)} (${fabricType(fabric)})` : S.none}`,
    `${S.msgQty}: `,
    `${S.msgDate}: `,
  ].join("\n");

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const selectGift = (code: string) => {
    setGiftCode(code);
    if (fabricId === null) {
      document.getElementById("fabrics")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ชุดของขวัญ */}
      <section id="gifts" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="brand-caps text-xs text-ink-soft">Corporate Gifts</p>
          <h2 className="mt-2 text-title font-bold">{t.gifts.title}</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">{t.gifts.desc}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {giftSets.map((g) => (
              <GiftCard
                key={g.code}
                gift={g}
                selected={g.code === giftCode}
                onSelect={() => selectGift(g.code)}
              />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a
              href={BRAND_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-ink bg-paper px-6 py-3 font-semibold transition hover:bg-ink hover:text-paper"
            >
              {t.gifts.seeAll}
            </a>
          </div>
        </div>
      </section>

      {/* ลายผ้า */}
      <section id="fabrics" className="scroll-mt-20 bg-sand px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="brand-caps text-xs text-ink/70">Choose your fabric</p>
          <h2 className="mt-2 text-title font-bold">{t.fabrics.title}</h2>
          <p className="mt-3 max-w-2xl text-ink/80">{t.fabrics.desc}</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {fabrics.map((f) => {
              const active = f.id === fabricId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFabricId(f.id)}
                  aria-pressed={active}
                  className={`group overflow-hidden rounded-2xl border-2 bg-paper text-left transition ${
                    active ? "border-tomato shadow-[0_6px_0_var(--tomato)]" : "border-transparent hover:-translate-y-1"
                  }`}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={f.src}
                      alt={`${t.fabrics.alt}${fabricName(f)}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                    {active && (
                      <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-tomato font-bold text-paper">
                        ✓
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold leading-snug">{fabricName(f)}</p>
                    <p className="text-xs text-ink-soft">{fabricType(f)}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* สรุปรายการ */}
          <div className="stamp mt-12">
            <div className="flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="hand text-3xl text-tomato">My gift note</p>
                <dl className="mt-3 grid gap-1 text-sm sm:text-base">
                  <div className="flex gap-2">
                    <dt className="text-ink-soft">{S.set}</dt>
                    <dd className="font-semibold">
                      {gift ? `${gift.name} · ฿${formatPrice(gift.price)}` : S.none}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-ink-soft">{S.fabric}</dt>
                    <dd className="font-semibold">{fabric ? fabricName(fabric) : S.none}</dd>
                  </div>
                </dl>
                <p className="mt-2 max-w-xl text-xs text-ink-soft">{S.note}</p>
              </div>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:flex-col md:items-stretch">
                <LineButton label={S.send} href={LINE_ADD_URL} />
                <button
                  type="button"
                  onClick={copySummary}
                  className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition hover:bg-sun"
                >
                  {copied ? S.copied : S.copy}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
