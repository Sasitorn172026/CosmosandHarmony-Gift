export const LINE_ID = "@cosmosandharmony";
export const LINE_ADD_URL = `https://line.me/R/ti/p/${LINE_ID}`;

export const BRAND_SITE_URL = "https://cosmosandharmony.com/";
export const FACEBOOK_URL = "https://www.facebook.com/CosmosAndHarmony/";
export const INSTAGRAM_URL = "https://www.instagram.com/cosmosandharmony/";

export type GiftSet = {
  code: string;
  name: string;
  price: number;
  items: string[];
  size: string;
  images: { src: string; kind: "wrap" | "box" }[];
};

const img = (code: string, kinds: ("wrap" | "box")[]) =>
  kinds.map((k) => ({
    src: `/images/gifts/gift-${code.toLowerCase()}-${k}.jpg`,
    kind: k,
  }));

export const giftSets: GiftSet[] = [
  {
    code: "A",
    name: "Sustainable Fabric Gift A",
    price: 750,
    items: [
      "Rice Butter Hand Cream 30 ml",
      "Upcycled Scrub Soap 100 g",
      "Black Glutinous Rice Aromatic Series 100 ml",
      "ใยบวบ (Lufa)",
    ],
    size: "15 x 15 x 5.9 cm",
    images: img("A", ["wrap", "box"]),
  },
  {
    code: "B",
    name: "Sustainable Fabric Gift B",
    price: 850,
    items: [
      "Cosmos & Harmony Aromatherapy Bag 50 g",
      "Cosmos & Harmony Shea Butter Soap 142 g",
      "Cosmos & Harmony Rice Butter Hand Cream 30 ml",
      "ผ้าขนหนู (Towel)",
    ],
    size: "19.2 x 19.2 x 7.5 cm",
    images: img("B", ["wrap", "box"]),
  },
  {
    code: "C",
    name: "Sustainable Fabric Gift C",
    price: 1000,
    items: [
      "Cosmos & Harmony Parfum Bag 40 g",
      "Cosmos & Harmony Rice Butter Hand Cream 30 ml",
      "STSNP Sweet Almond and Jojoba Shower Oil 100 ml",
      "STSNP Salt Scrub 80 g",
      "STSNP Pillow Spray 30 ml",
      "NMI Body Oil 200 ml",
    ],
    size: "14.5 x 14.5 x 14.5 cm",
    images: img("C", ["wrap", "box"]),
  },
  {
    code: "D",
    name: "Sustainable Fabric Gift D",
    price: 1300,
    items: [
      "Rice Butter Hand Cream 30 ml",
      "Aroma Oil Roller 8 ml",
      "Upcycled Scrub Soap 100 g",
      "Thai Rice Soap 25 g x 4 ก้อน",
      "Black Glutinous Rice Aromatic Series 200 ml",
    ],
    size: "19.2 x 19.2 x 7.5 cm",
    images: img("D", ["wrap", "box"]),
  },
  {
    code: "E",
    name: "Sustainable Fabric Gift E",
    price: 1500,
    items: [
      "Katharsis Air + Linen Spray 50 ml",
      "STSNP Sweet Almond and Shea Butter Hand Lotion 50 ml",
      "STSNP Sweet Almond and Jojoba Shower Oil 100 ml",
      "STSNP Salt Scrub 80 g",
      "Cosmos & Harmony Thai Rice Soap 25 g x 4 ก้อน",
      "Cosmos & Harmony Wonderfully Uplifting Body Oil Thai Perfume 10 ml",
      "ถุงผ้าหูรูด Katharsis",
    ],
    size: "19.2 x 19.2 x 7.5 cm",
    images: img("E", ["wrap", "box"]),
  },
  {
    code: "F",
    name: "Sustainable Fabric Gift F",
    price: 1500,
    items: [
      "Cosmos & Harmony Rice Butter Hand Cream 30 ml x 2 หลอด",
      "Cosmos & Harmony Upcycling Scrub Soap 100 g",
      "Cosmos & Harmony Thai Rice Soap 25 g x 4 ก้อน",
      "Cosmos & Harmony Black Glutinous Rice Aromatic Series 100 ml",
      "Cosmos & Harmony What a Relief Magnesium Lotion 10 ml",
      "Cosmos & Harmony Wonderfully Uplifting Body Oil Thai Perfume 10 ml",
    ],
    size: "23 x 23 x 7 cm",
    images: img("F", ["wrap"]),
  },
  {
    code: "G",
    name: "Sustainable Fabric Gift G",
    price: 2000,
    items: [
      "Cosmos & Harmony Black Glutinous Rice Aromatic Shampoo 100 ml",
      "Cosmos & Harmony Black Glutinous Rice Aromatic Conditioner 100 ml",
      "Cosmos & Harmony Parfum Bag 40 g",
      "Cosmos & Harmony Upcycling Scrub Soap 100 g",
      "Cosmos & Harmony Rice Butter Hand Cream 30 ml",
      "Cosmos & Harmony Perfume Oil 8 ml",
      "STSNP Sweet Almond and Jojoba Shower Oil 100 ml",
      "Katharsis Reed Diffuser 50 ml",
      "NMI Bath Salt 50 g",
      "ถุงผ้าหูรูด Katharsis",
    ],
    size: "23 x 23 x 7 cm",
    images: img("G", ["wrap", "box"]),
  },
  {
    code: "H",
    name: "Sustainable Fabric Gift H",
    price: 2000,
    items: [
      "เครื่องพ่นอโรม่า 1 เครื่อง",
      "Earthtones Essential Oil Blend 15 ml",
      "STSNP Sweet Almond and Shea Butter Hand Lotion 50 ml",
      "NMI Bath Salt 50 g",
      "STSNP Pillow Spray 30 ml",
      "Cosmos & Harmony Thai Rice Soap 25 g x 4 ก้อน",
    ],
    size: "18 x 18 x 18 cm",
    images: img("H", ["wrap", "box"]),
  },
];

export type Fabric = { id: number; name: string; type: string; nameEn: string; typeEn: string; src: string };

export const fabrics: Fabric[] = [
  { id: 1, name: "ลายบ้านอินเดียแดง", type: "ผ้าฝ้าย", nameEn: "Red teepee print", typeEn: "Cotton" },
  { id: 2, name: "ลายดอกไม้ สีพีช-ฟ้า", type: "ผ้าสาลู 2 ชั้น", nameEn: "Peach & blue floral", typeEn: "Double-layer muslin" },
  { id: 3, name: "ลายดอกไม้ สีกรม-แดง", type: "ผ้าฝ้าย", nameEn: "Navy & red floral", typeEn: "Cotton" },
  { id: 4, name: "ลายปลา", type: "ผ้าสาลู 2 ชั้น", nameEn: "Fish print", typeEn: "Double-layer muslin" },
  { id: 5, name: "ลายดอกไม้เล็ก", type: "ผ้าสาลู 2 ชั้น", nameEn: "Small floral", typeEn: "Double-layer muslin" },
  { id: 6, name: "ลายเส้น", type: "ผ้าฝ้าย", nameEn: "Stripes", typeEn: "Cotton" },
  { id: 7, name: "ลาย Cosmos & Harmony (ไอคอน)", type: "ผ้า Cotton", nameEn: "Cosmos & Harmony icons", typeEn: "Cotton" },
  { id: 8, name: "ลาย Cosmos & Harmony (วงกลม)", type: "ผ้า Cotton", nameEn: "Cosmos & Harmony circle", typeEn: "Cotton" },
].map((f) => ({ ...f, src: `/images/fabrics/fabric-${f.id}.jpg` }));

export const formatPrice = (n: number) => n.toLocaleString("en-US");
