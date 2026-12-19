"use client";

import Image from "next/image";
import { useState } from "react";
import { BRAND_SITE_URL, fabrics, formatPrice, giftSets, LINE_ADD_URL, LINE_ID, type GiftSet } from "@/lib/data";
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

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border-2 bg-paper transition ${
        selected ? "border-tomato shadow-[0_6px_0_var(--tomato)]" : "border-ink/10"
      }`}
    >
      <div className="relative aspect-square bg-sand-soft">
        <Image
          src={gift.images[view].src}
          alt={`${gift.name} แบบ${gift.images[view].label}`}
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
                {im.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-end justify-between gap-3 border-b-2 border-dashed border-ink/15 pb-3">
          <div>
            <h3 className="brand-caps text-2xl leading-none sm:text-[1.7rem]">Set {gift.code}</h3>
            <p className="mt-1.5 text-sm text-ink-soft">{gift.name}</p>
          </div>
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
          รายละเอียดสินค้า ({gift.items.length} รายการ)
          <span aria-hidden className={`transition ${open ? "rotate-180" : ""}`}>▾</span>
        </button>
        {open && (
          <ul className="space-y-1 text-sm text-ink-soft">
            {gift.items.map((it) => (
              <li key={it} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-ink-soft">ขนาดกล่อง {gift.size}</p>
        <button
          type="button"
          onClick={onSelect}
          className={`mt-auto rounded-full border-2 border-ink px-4 py-2.5 font-semibold transition ${
            selected ? "bg-ink text-paper" : "hover:bg-sun"
          }`}
        >
          {selected ? "✓ เลือกชุดนี้แล้ว" : "เลือกชุดนี้"}
        </button>
      </div>
    </article>
  );
}

export default function GiftBuilder() {
  const [giftCode, setGiftCode] = useState<string | null>(null);
  const [fabricId, setFabricId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const gift = giftSets.find((g) => g.code === giftCode) ?? null;
  const fabric = fabrics.find((f) => f.id === fabricId) ?? null;

  const message = [
    "สวัสดีค่ะ สนใจชุดของขวัญ Cosmos & Harmony",
    gift ? `ชุดที่เลือก: ${gift.name} (${formatPrice(gift.price)} บาท)` : "ชุดที่เลือก: ยังไม่ได้เลือก",
    fabric ? `ลายผ้า: ${fabric.name} (${fabric.type})` : "ลายผ้า: ยังไม่ได้เลือก",
    "จำนวน: ",
    "วันที่ต้องการใช้: ",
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
          <h2 className="mt-2 text-title font-bold">ชุดของขวัญและราคา</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            ราคาต่อชุด (บาท) ทุกชุดห่อด้วยผ้าแบบ Furoshiki กด &ldquo;ห่อผ้า / ในกล่อง&rdquo; เพื่อดูรูปทั้งสองแบบ
            แล้วกด &ldquo;เลือกชุดนี้&rdquo; เพื่อไปเลือกลายผ้าต่อ
          </p>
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
              ดูสินค้าทั้งหมดของ Cosmos &amp; Harmony ↗
            </a>
          </div>
        </div>
      </section>

      {/* ลายผ้า */}
      <section id="fabrics" className="scroll-mt-20 bg-sand px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="brand-caps text-xs text-ink/70">Choose your fabric</p>
          <h2 className="mt-2 text-title font-bold">เลือกลายผ้าห่อของขวัญ</h2>
          <p className="mt-3 max-w-2xl text-ink/80">
            ผ้าทุกผืนนำกลับไปใช้ต่อได้ เป็นผ้าห่อของ ผ้าเช็ดอเนกประสงค์ หรือผ้าตกแต่งบ้าน
            แตะที่ลายที่ชอบ แล้วส่งรายการทางไลน์ได้เลย
          </p>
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
                      alt={`ผ้า${f.name}`}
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
                    <p className="text-sm font-semibold leading-snug">{f.name}</p>
                    <p className="text-xs text-ink-soft">{f.type}</p>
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
                    <dt className="text-ink-soft">ชุดของขวัญ:</dt>
                    <dd className="font-semibold">
                      {gift ? `${gift.name} · ฿${formatPrice(gift.price)}` : "ยังไม่ได้เลือก"}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-ink-soft">ลายผ้า:</dt>
                    <dd className="font-semibold">{fabric ? fabric.name : "ยังไม่ได้เลือก"}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs text-ink-soft">
                  กดปุ่มเพื่อเปิด LINE {LINE_ID} แล้วแจ้งชุดและลายผ้าที่เลือก พร้อมจำนวนและวันที่ต้องการใช้
                  หรือกด &ldquo;คัดลอกรายการ&rdquo; ก่อน แล้วไปวางในแชทได้เลย
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:flex-col md:items-stretch">
                <LineButton label="ส่งรายการนี้ทางไลน์" href={LINE_ADD_URL} />
                <button
                  type="button"
                  onClick={copySummary}
                  className="rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition hover:bg-sun"
                >
                  {copied ? "✓ คัดลอกแล้ว" : "คัดลอกรายการ"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
