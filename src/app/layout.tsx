import type { Metadata } from "next";
import { Fredoka, M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mplusRounded = M_PLUS_Rounded_1c({
  variable: "--font-mplus-rounded",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "NEON GROOVE｜キッズ向けヒップホップダンススクール",
  description:
    "キッズ中心・大人初心者歓迎のヒップホップダンススクール。安心して通える環境とストリート感のあるレッスンで、楽しみながら上達。体験レッスン受付中。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${fredoka.variable} ${mplusRounded.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
