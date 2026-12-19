"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "th" | "en";

const th = {
  nav: { gifts: "ชุดของขวัญ", fabrics: "ลายผ้า", faq: "คำถาม", contact: "ติดต่อ", site: "เว็บไซต์หลัก" },
  lineCta: "ทักไลน์เลย",
  homeLabel: "Cosmos & Harmony หน้าแรก",
  hero: {
    line1: "ของขวัญห่อผ้า",
    line2: "ที่ผู้รับ",
    highlight: "เก็บไว้ใช้ต่อ",
    sub: "ชุดของขวัญจาก Cosmos & Harmony ห่อด้วยผ้าแบบ Furoshiki เลือกลายผ้า กลิ่น การ์ด สายคาด และป้ายแท็กได้เอง สำหรับลูกค้า คู่ค้า ทีมงาน และคนสำคัญในทุกโอกาส",
    secondary: "ดูชุดของขวัญ",
    imgMain: "ชุดของขวัญห่อผ้าและกล่องของขวัญ Cosmos & Harmony",
    imgSmall: "ของขวัญห่อผ้าลายดอกไม้สีพีช",
  },
  why: {
    title: "เปลี่ยนของขวัญธรรมดา ให้เป็นความทรงจำที่ผู้รับเก็บไว้",
    items: [
      {
        title: "ห่อด้วยผ้าแบบ Furoshiki",
        body: "ศิลปะการห่อผ้าแบบญี่ปุ่นที่เรียบง่ายแต่ใส่ใจทุกมุม ผ้าที่ห่อมาผู้รับเอาไปใช้ต่อในชีวิตประจำวันได้ ลดกระดาษห่อของขวัญที่ใช้ครั้งเดียวแล้วทิ้ง",
      },
      {
        title: "ปรับให้เข้ากับแบรนด์หรือธีมงาน",
        body: "เลือกกลิ่นหรือสูตรผลิตภัณฑ์จากคอลเลกชัน เลือกผ้า การ์ดอวยพร สายคาด และป้ายแท็ก ใส่ข้อความที่อยากบอก ให้ของขวัญแต่ละชุดเล่าเรื่องของแบรนด์หรือของงานนั้น",
      },
      {
        title: "บรรจุภัณฑ์ที่ใช้ต่อได้หลังแกะ",
        body: "กล่องกระดาษลูกฟูกเบาแต่แข็งแรง ช่วยกันสินค้าระหว่างขนส่ง แกะแล้วใช้เป็นกล่องเก็บของหรือกล่องจัดระเบียบต่อได้ ส่วนผ้าห่อใช้ต่อเป็นผ้าห่อของ ผ้าเช็ดอเนกประสงค์ หรือผ้าตกแต่งบ้าน",
      },
    ],
    stepsTitle: "สร้างชุดของขวัญของตัวเองใน 4 ขั้น",
    steps: [
      { title: "เลือกชุดของขวัญ", body: "8 ชุด ราคาเริ่มต้น 750 บาท" },
      { title: "เลือกลายผ้า", body: "8 ลาย ทั้งผ้าฝ้าย ผ้าสาลู และผ้าลาย Cosmos & Harmony" },
      { title: "เลือกรายละเอียด", body: "กลิ่น การ์ดอวยพร สายคาด ป้ายแท็ก และข้อความ" },
      { title: "ทักไลน์สรุปงาน", body: "บอกจำนวนชุดและวันที่ต้องใช้ ทีมงานจะเช็คแล้วแจ้งกลับ" },
    ],
  },
  gifts: {
    title: "ชุดของขวัญและราคา",
    desc: "ราคาต่อชุด (บาท) ทุกชุดห่อด้วยผ้าแบบ Furoshiki กด “ห่อผ้า / ในกล่อง” เพื่อดูรูปทั้งสองแบบ แล้วกด “เลือกชุดนี้” เพื่อไปเลือกลายผ้าต่อ",
    wrap: "ห่อผ้า",
    box: "ในกล่อง",
    details: (n: number) => `รายละเอียดสินค้า (${n} รายการ)`,
    boxSize: "ขนาดกล่อง",
    choose: "เลือกชุดนี้",
    chosen: "✓ เลือกชุดนี้แล้ว",
    seeAll: "ดูสินค้าทั้งหมดของ Cosmos & Harmony ↗",
  },
  fabrics: {
    title: "เลือกลายผ้าห่อของขวัญ",
    desc: "ผ้าทุกผืนนำกลับไปใช้ต่อได้ เป็นผ้าห่อของ ผ้าเช็ดอเนกประสงค์ หรือผ้าตกแต่งบ้าน แตะที่ลายที่ชอบ แล้วส่งรายการทางไลน์ได้เลย",
    alt: "ผ้า",
  },
  summary: {
    set: "ชุดของขวัญ:",
    fabric: "ลายผ้า:",
    none: "ยังไม่ได้เลือก",
    note: "กดปุ่มเพื่อเปิด LINE @cosmosandharmony แล้วแจ้งชุดและลายผ้าที่เลือก พร้อมจำนวนและวันที่ต้องการใช้ หรือกด “คัดลอกรายการ” ก่อน แล้วไปวางในแชทได้เลย",
    send: "ส่งรายการนี้ทางไลน์",
    copy: "คัดลอกรายการ",
    copied: "✓ คัดลอกแล้ว",
    msgIntro: "สวัสดีค่ะ สนใจชุดของขวัญ Cosmos & Harmony",
    msgSet: "ชุดที่เลือก",
    msgFabric: "ลายผ้า",
    msgQty: "จำนวน",
    msgDate: "วันที่ต้องการใช้",
    baht: "บาท",
  },
  audience: {
    title: "เหมาะกับใครบ้าง",
    items: [
      { title: "ของขวัญองค์กร", body: "Client Gift, Partner Gift, Employee Gift และ Welcome Gift ต้อนรับพนักงานใหม่" },
      { title: "ธุรกิจที่ดูแลความสัมพันธ์กับลูกค้า", body: "ธนาคาร ประกันภัย อสังหาริมทรัพย์ คลินิก และร้านค้าที่มอบของสมนาคุณ" },
      { title: "โรงแรม อีเวนต์ และงานสัมมนา", body: "ของชำร่วยหรือกล่องของขวัญที่ออกแบบตามธีมงาน" },
      { title: "ของขวัญสำหรับคนสำคัญ", body: "วันเกิด ปีใหม่ ครบรอบ แสดงความยินดี และของฝากจากการเดินทาง" },
    ],
  },
  brand: {
    imgAlt: "แสตมป์และลวดลายของ Cosmos & Harmony",
    title: "การให้ของขวัญ คือพิธีเล็ก ๆ ที่มีความหมาย",
    lead: "ของขวัญชิ้นเล็กส่งความรัก โชค และความผูกพัน จากใจหนึ่งไปถึงอีกใจหนึ่ง",
    body: "Cosmos & Harmony เป็นแบรนด์ไลฟ์สไตล์ที่เฉลิมฉลองชีวิตผ่านการดูแลตัวเองและการให้ของขวัญ ผสมงานออกแบบ ความรู้สึก และเรื่องเล่าทางวัฒนธรรมไว้ด้วยกัน งานภาพของเราได้แรงบันดาลใจจากสมุดบันทึกของนักเดินทาง ที่เก็บความทรงจำไว้ด้วยการเขียน วาด และประทับตรา",
  },
  faq: {
    title: "คำถามที่พบบ่อย",
    items: [
      {
        q: "สั่งขั้นต่ำกี่ชุด ใช้เวลาเตรียมนานแค่ไหน",
        a: "ขึ้นอยู่กับจำนวนและรายละเอียดที่ปรับแต่ง ทักไลน์บอกจำนวนชุดและวันที่ต้องใช้ ทีมงานจะเช็คแล้วแจ้งกลับ",
      },
      {
        q: "ใส่โลโก้หรือข้อความของบริษัทได้ไหม",
        a: "ได้ ปรับการ์ดอวยพร สายคาด และป้ายแท็กให้มีโลโก้ ข้อความ หรือธีมของงานได้ ส่งไฟล์โลโก้และข้อความมาทางไลน์ได้เลย",
      },
      {
        q: "เปลี่ยนกลิ่นหรือสินค้าในชุดได้ไหม",
        a: "เลือกกลิ่นหรือสูตรผลิตภัณฑ์จากคอลเลกชันที่มีได้ บอกชุดที่สนใจกับกลิ่นที่ชอบมาทางไลน์ ทีมงานจะเช็คให้ว่าสลับอะไรได้บ้าง",
      },
      {
        q: "ผ้าห่อทำจากอะไร เอาไปใช้ต่อได้ไหม",
        a: "มีทั้งผ้าฝ้าย ผ้า Cotton และผ้าสาลูเกรดพรีเมียมเส้นใยยาว เนื้อนุ่ม เบา ขุยน้อย ย้อมและพิมพ์จากโรงงานรักษ์โลกที่เชียงใหม่ ใช้ต่อเป็นผ้าห่อของ ผ้าเช็ดอเนกประสงค์ ผ้าตกแต่ง หรือของใช้ในบ้านได้",
      },
    ],
  },
  contact: {
    title: "ติดต่อเรา",
    body: "บอกจำนวนชุด งบต่อชุด และวันที่ต้องใช้ ทีมงานจะช่วยแนะนำชุดและลายผ้าที่เข้ากับงานของคุณ",
    more: "ดูสินค้าอื่น ๆ ของแบรนด์ได้ที่",
  },
  footer: { all: "ดูสินค้าทั้งหมด:" },
};

export type Dict = typeof th;

const en: Dict = {
  nav: { gifts: "Gift sets", fabrics: "Fabrics", faq: "FAQ", contact: "Contact", site: "Main website" },
  lineCta: "Chat on LINE",
  homeLabel: "Cosmos & Harmony home",
  hero: {
    line1: "Fabric-wrapped gifts",
    line2: "they’ll ",
    highlight: "keep using",
    sub: "Every Cosmos & Harmony gift set comes wrapped furoshiki-style. Pick the fabric, scent, card, band and tag yourself, for clients, partners, your team or anyone who matters, whatever the occasion.",
    secondary: "See gift sets",
    imgMain: "Cosmos & Harmony gift set wrapped in cloth beside an open gift box",
    imgSmall: "Gift wrapped in peach floral cloth",
  },
  why: {
    title: "Turn an everyday gift into something they’ll remember",
    items: [
      {
        title: "Wrapped furoshiki-style",
        body: "The Japanese art of wrapping with cloth: simple, beautiful and careful in every fold. The cloth is theirs to reuse day to day, so there’s no single-use gift wrap to throw away.",
      },
      {
        title: "Made to match your brand or event",
        body: "Choose scents or formulas from our collection, then pick the fabric, greeting card, band and tag. Add your own message so each set tells the story of your brand or occasion.",
      },
      {
        title: "Packaging that lives on",
        body: "Our corrugated boxes are light but sturdy and keep everything safe in transit. Once opened, they make handy storage or organizer boxes. The cloth can wrap the next gift, or become a cleaning cloth or home décor.",
      },
    ],
    stepsTitle: "Build your own gift set in 4 steps",
    steps: [
      { title: "Pick a gift set", body: "8 sets, from 750 THB" },
      { title: "Pick a fabric", body: "8 prints in cotton, double-layer muslin and our own Cosmos & Harmony designs" },
      { title: "Choose the details", body: "Scent, greeting card, band, tag and message" },
      { title: "Message us on LINE", body: "Tell us how many sets you need and when. We’ll check and get back to you." },
    ],
  },
  gifts: {
    title: "Gift sets & prices",
    desc: "Prices are per set, in Thai baht. Every set comes wrapped furoshiki-style. Tap “Wrapped / In the box” to see both looks, then “Choose this set” to pick your fabric.",
    wrap: "Wrapped",
    box: "In the box",
    details: (n: number) => `What’s inside (${n} items)`,
    boxSize: "Box size",
    choose: "Choose this set",
    chosen: "✓ Selected",
    seeAll: "Shop all Cosmos & Harmony products ↗",
  },
  fabrics: {
    title: "Choose your wrapping cloth",
    desc: "Every cloth can be reused to wrap, wipe or decorate around the home. Tap the print you like, then send us your picks on LINE.",
    alt: "Fabric: ",
  },
  summary: {
    set: "Gift set:",
    fabric: "Fabric:",
    none: "Not chosen yet",
    note: "Tap the button to open LINE @cosmosandharmony, then tell us your set and fabric along with the quantity and date you need them. Or tap “Copy my picks” first and paste it into the chat.",
    send: "Send my picks on LINE",
    copy: "Copy my picks",
    copied: "✓ Copied",
    msgIntro: "Hi, I’m interested in a Cosmos & Harmony gift set",
    msgSet: "Set",
    msgFabric: "Fabric",
    msgQty: "Quantity",
    msgDate: "Date needed",
    baht: "THB",
  },
  audience: {
    title: "Who it’s for",
    items: [
      { title: "Corporate gifting", body: "Client, partner and employee gifts, plus welcome kits for new hires" },
      { title: "Relationship-driven businesses", body: "Banks, insurers, real estate, clinics and shops giving thank-you gifts" },
      { title: "Hotels, events & seminars", body: "Favors or gift boxes designed around your theme" },
      { title: "For the people who matter", body: "Birthdays, New Year, anniversaries, congratulations and souvenirs from your travels" },
    ],
  },
  brand: {
    imgAlt: "Cosmos & Harmony stamps and patterns",
    title: "Gift-giving is a small ritual with real meaning",
    lead: "A small gesture that carries love, luck and connection from one heart to another.",
    body: "Cosmos & Harmony is a lifestyle brand that celebrates life through meaningful self-care and gifting rituals, bringing together creative design, emotional wellness and cultural storytelling. Our art direction draws on the journals travelers keep, where memories live on as writing, drawings and stamps.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "What’s the minimum order, and how long does it take?",
        a: "It depends on the quantity and how much you customize. Message us on LINE with the number of sets and the date you need them, and we’ll check and get back to you.",
      },
      {
        q: "Can you add our logo or message?",
        a: "Yes. The greeting card, band and tag can carry your logo, message or event theme. Just send your logo file and message on LINE.",
      },
      {
        q: "Can I change the scent or products in a set?",
        a: "You can choose scents or formulas from our collection. Tell us on LINE which set you like and the scent you prefer, and we’ll let you know what can be swapped.",
      },
      {
        q: "What is the wrapping cloth made of? Can it be reused?",
        a: "We use cotton and premium long-staple double-layer muslin that’s soft, light and low-lint, dyed and printed at an eco-conscious factory in Chiang Mai. Afterward, use it to wrap something else, as a cleaning cloth, as décor or around the house.",
      },
    ],
  },
  contact: {
    title: "Contact us",
    body: "Tell us how many sets you need, your budget per set and your date. We’ll help you choose sets and fabrics that suit your event.",
    more: "See more from the brand at",
  },
  footer: { all: "Shop all products:" },
};

export const dict: Record<Lang, Dict> = { th, en };

/* รายการสินค้าที่เป็นภาษาไทย แปลเป็นอังกฤษ */
export function itemText(item: string, lang: Lang) {
  if (lang === "th") return item;
  const exact: Record<string, string> = {
    "ใยบวบ (Lufa)": "Loofah",
    "ผ้าขนหนู (Towel)": "Towel",
    "เครื่องพ่นอโรม่า 1 เครื่อง": "Aroma diffuser",
    "ถุงผ้าหูรูด Katharsis": "Katharsis drawstring bag",
  };
  return exact[item] ?? item.replace(" ก้อน", " bars").replace(" หลอด", " tubes");
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "th", t: th, setLang: () => {} });

const STORAGE_KEY = "ch-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("th");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const initial = fromUrl === "en" || fromUrl === "th" ? fromUrl : saved;
    if (initial === "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- อ่านภาษาที่เคยเลือกไว้หลังโหลดหน้า
      setLangState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return <LangContext.Provider value={{ lang, t: dict[lang], setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="เลือกภาษา / Language"
      className={`inline-flex rounded-full border-2 border-ink bg-paper p-0.5 text-xs font-bold ${className}`}
    >
      {(["th", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 transition ${lang === l ? "bg-ink text-paper" : "text-ink"}`}
        >
          {l === "th" ? "TH" : "EN"}
        </button>
      ))}
    </div>
  );
}
