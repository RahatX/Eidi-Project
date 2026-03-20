import type { Metadata } from "next";
import { Noto_Sans_Bengali, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const notoSerifBengali = Noto_Sans_Bengali({
  variable: "--font-noto-serif-bengali",
});

export const metadata: Metadata = {
  title: "Eid Mubarak 🌙",
  description: "Wishing you and your family a very happy Eid! ❤️",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${notoSerifBengali.variable} antialiased`}
        cz-shortcut-listen="true"
      >
        {children}
      </body>
    </html>
  );
}
