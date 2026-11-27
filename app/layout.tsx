import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// 1️⃣ Load each font from Google Fonts
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains",
});

// 2️⃣ Info for the browser tab & Google
export const metadata: Metadata = {
  title: "Palak More — Portfolio",
  description: "Aspiring backend developer · Software Development student at TCET",
};

// 📱 colour of the phone's browser bar
export const viewport: Viewport = {
  themeColor: "#efe9ff",
};

// 3️⃣ The frame around every page
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} ${jetbrains.variable}`}
    >
      {/* suppressHydrationWarning: browser extensions (like ColorZilla) add attributes to <body>; ignore that */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
