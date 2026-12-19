import Image from "next/image";
import GiftBuilder from "@/components/GiftBuilder";
import LineButton, { LineIcon } from "@/components/LineButton";
import SocialLinks from "@/components/SocialLinks";
import { BRAND_SITE_URL, LINE_ADD_URL, LINE_ID } from "@/lib/data";

const highlights = [
  {
    icon: "/images/ci/icon-highfive.png",
    color: "bg-sun",
    title: "ห่อด้วยผ้าแบบ Furoshiki",
    body: "ศิลปะการห่อผ้าแบบญี่ปุ่นที่เรียบง่ายแต่ใส่ใจทุกมุม ผ้าที่ห่อมาผู้รับเอาไปใช้ต่อในชีวิตประจำวันได้ ลดกระดาษห่อของขวัญที่ใช้ครั้งเดียวแล้วทิ้ง",
  },
  {
    icon: "/images/ci/icon-flower.png",
    color: "bg-sky",
    title: "ปรับให้เข้ากับแบรนด์หรือธีมงาน",
    body: "เลือกกลิ่นหรือสูตรผลิตภัณฑ์จากคอลเลกชัน เลือกผ้า การ์ดอวยพร สายคาด และป้ายแท็ก ใส่ข้อความที่อยากบอก ให้ของขวัญแต่ละชุดเล่าเรื่องของแบรนด์หรือของงานนั้น",
  },
  {
    icon: "/images/ci/icon-leaf.png",
    color: "bg-rose",
    title: "บรรจุภัณฑ์ที่ใช้ต่อได้หลังแกะ",
    body: "กล่องกระดาษลูกฟูกเบาแต่แข็งแรง ช่วยกันสินค้าระหว่างขนส่ง แกะแล้วใช้เป็นกล่องเก็บของหรือกล่องจัดระเบียบต่อได้ ส่วนผ้าห่อใช้ต่อเป็นผ้าห่อของ ผ้าเช็ดอเนกประสงค์ หรือผ้าตกแต่งบ้าน",
  },
];

const steps = [
  { n: "1", title: "เลือกชุดของขวัญ", body: "8 ชุด ราคาเริ่มต้น 750 บาท" },
  { n: "2", title: "เลือกลายผ้า", body: "8 ลาย ทั้งผ้าฝ้าย ผ้าสาลู และผ้าลาย Cosmos & Harmony" },
  { n: "3", title: "เลือกรายละเอียด", body: "กลิ่น การ์ดอวยพร สายคาด ป้ายแท็ก และข้อความ" },
  { n: "4", title: "ทักไลน์สรุปงาน", body: "บอกจำนวนชุดและวันที่ต้องใช้ ทีมงานจะเช็คแล้วแจ้งกลับ" },
];

const audiences = [
  {
    title: "ของขวัญองค์กร",
    body: "Client Gift, Partner Gift, Employee Gift และ Welcome Gift ต้อนรับพนักงานใหม่",
  },
  {
    title: "ธุรกิจที่ดูแลความสัมพันธ์กับลูกค้า",
    body: "ธนาคาร ประกันภัย อสังหาริมทรัพย์ คลินิก และร้านค้าที่มอบของสมนาคุณ",
  },
  {
    title: "โรงแรม อีเวนต์ และงานสัมมนา",
    body: "ของชำร่วยหรือกล่องของขวัญที่ออกแบบตามธีมงาน",
  },
  {
    title: "ของขวัญสำหรับคนสำคัญ",
    body: "วันเกิด ปีใหม่ ครบรอบ แสดงความยินดี และของฝากจากการเดินทาง",
  },
];

const faqs = [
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

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* แถบบน */}
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-mist/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <a href="#top" className="text-[17px] sm:text-xl" aria-label="Cosmos & Harmony หน้าแรก">
            <Logo />
          </a>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#gifts" className="hover:underline">ชุดของขวัญ</a>
            <a href="#fabrics" className="hover:underline">ลายผ้า</a>
            <a href="#faq" className="hover:underline">คำถาม</a>
            <a href="#contact" className="hover:underline">ติดต่อ</a>
            <a href={BRAND_SITE_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
              เว็บไซต์หลัก ↗
            </a>
          </nav>
          <LineButton size="sm" />
        </div>
      </header>

      {/* ส่วนหัว */}
      <section id="top" className="relative px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="brand-caps text-xs text-ink-soft">Corporate &amp; Special Occasion Gifts</p>
            <h1 className="mt-4 text-hero font-bold">
              ของขวัญห่อผ้า
              <br />
              ที่ผู้รับ<span className="relative whitespace-nowrap">
                <span className="relative z-10">เก็บไว้ใช้ต่อ</span>
                <span aria-hidden className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-sun sm:h-4" />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lead text-ink-soft">
              ชุดของขวัญจาก Cosmos &amp; Harmony ห่อด้วยผ้าแบบ Furoshiki เลือกลายผ้า กลิ่น การ์ด
              สายคาด และป้ายแท็กได้เอง สำหรับลูกค้า คู่ค้า ทีมงาน และคนสำคัญในทุกโอกาส
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LineButton />
              <a
                href="#gifts"
                className="rounded-full border-2 border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-paper"
              >
                ดูชุดของขวัญ
              </a>
            </div>
            <p className="hand mt-8 text-3xl text-ink-soft">Discover the Universe Within You</p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="stamp rotate-2">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gifts/gift-f-wrap.jpg"
                  alt="ชุดของขวัญห่อผ้าและกล่องของขวัญ Cosmos & Harmony"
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
                    alt="ของขวัญห่อผ้าลายดอกไม้สีพีช"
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
          <h2 className="mt-2 max-w-2xl text-title font-bold">
            เปลี่ยนของขวัญธรรมดา ให้เป็นความทรงจำที่ผู้รับเก็บไว้
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border-2 border-ink p-6">
                <div className={`grid h-16 w-16 place-items-center rounded-full ${h.color}`}>
                  <Image src={h.icon} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{h.title}</h3>
                <p className="mt-2 text-ink-soft">{h.body}</p>
              </div>
            ))}
          </div>

          {/* ขั้นตอน */}
          <div className="mt-16 rounded-3xl bg-ink p-6 text-paper sm:p-10">
            <p className="hand text-4xl text-sun">Make it yours</p>
            <h3 className="mt-1 text-2xl font-bold">สร้างชุดของขวัญของตัวเองใน 4 ขั้น</h3>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4 lg:flex-col">
                  <span className="brand-caps grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tomato text-lg tracking-normal">
                    {s.n}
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
          <h2 className="mt-2 text-title font-bold">เหมาะกับใครบ้าง</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {audiences.map((a, i) => (
              <div key={a.title} className="flex gap-4 rounded-2xl bg-mist p-5">
                <Image
                  src={["/images/ci/icon-friends.png", "/images/ci/icon-clover.png", "/images/ci/icon-dance.png", "/images/ci/icon-apple.png"][i]}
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
              alt="แสตมป์และลวดลายของ Cosmos & Harmony"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-3"
            />
          </div>
          <div>
            <p className="hand text-4xl">I love life · Be yourself · Love others</p>
            <h2 className="mt-4 text-title font-bold">การให้ของขวัญ คือพิธีเล็ก ๆ ที่มีความหมาย</h2>
            <p className="mt-4 text-lead">
              ของขวัญชิ้นเล็กส่งความรัก โชค และความผูกพัน จากใจหนึ่งไปถึงอีกใจหนึ่ง
            </p>
            <p className="mt-4 text-ink/80">
              Cosmos &amp; Harmony เป็นแบรนด์ไลฟ์สไตล์ที่เฉลิมฉลองชีวิตผ่านการดูแลตัวเองและการให้ของขวัญ
              ผสมงานออกแบบ ความรู้สึก และเรื่องเล่าทางวัฒนธรรมไว้ด้วยกัน
              งานภาพของเราได้แรงบันดาลใจจากสมุดบันทึกของนักเดินทาง ที่เก็บความทรงจำไว้ด้วยการเขียน วาด และประทับตรา
            </p>
          </div>
        </div>
      </section>

      {/* คำถามที่พบบ่อย */}
      <section id="faq" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="brand-caps text-xs text-ink-soft">FAQ</p>
          <h2 className="mt-2 text-title font-bold">คำถามที่พบบ่อย</h2>
          <div className="mt-8 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
            {faqs.map((f) => (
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
          <h2 className="mt-2 text-title font-bold">ติดต่อเรา</h2>
          <p className="mx-auto mt-4 max-w-xl text-lead">
            บอกจำนวนชุด งบต่อชุด และวันที่ต้องใช้ ทีมงานจะช่วยแนะนำชุดและลายผ้าที่เข้ากับงานของคุณ
          </p>
          <div className="mt-8 flex justify-center">
            <LineButton />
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
            ดูสินค้าอื่น ๆ ของแบรนด์ได้ที่{" "}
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
              ดูสินค้าทั้งหมด:{" "}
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
