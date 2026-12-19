import type { Metadata, Viewport } from "next";
import { Anuphan, Montserrat, Reenie_Beanie } from "next/font/google";
import "./globals.css";

const thai = Anuphan({
  variable: "--nf-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const display = Montserrat({
  variable: "--nf-display",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const hand = Reenie_Beanie({
  variable: "--nf-hand",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl = "https://cosmosandharmony-gift.vercel.app";
const title = "Cosmos & Harmony Gift | ของขวัญห่อผ้า สำหรับองค์กรและทุกโอกาสพิเศษ";
const description =
  "ชุดของขวัญห่อผ้าแบบ Furoshiki จาก Cosmos & Harmony เลือกลายผ้า กลิ่น การ์ด สายคาด และป้ายแท็กได้เอง เหมาะสำหรับมอบให้ลูกค้า คู่ค้า ทีมงาน และคนสำคัญ ทักไลน์ @cosmosandharmony";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Cosmos & Harmony",
    locale: "th_TH",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "ชุดของขวัญห่อผ้า Cosmos & Harmony" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#d2c6a5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${thai.variable} ${display.variable} ${hand.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
