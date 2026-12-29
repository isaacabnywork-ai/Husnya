import type { Metadata } from "next";
import { Playfair_Display, Roboto } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { SiteChrome } from "@/components/SiteChrome";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HUSNYA by Divya Jaiswal | Lucknowi Chikankari, Handwork & Jewellery",
  description:
    "Discover authentic Lucknowi Chikankari kurtis, handcrafted festive suits, and artisan traditional jewellery by Husnya by Divya Jaiswal.",
  keywords: [
    "Husnya",
    "Divya Jaiswal",
    "Chikankari Kurtis",
    "Lucknowi Chikankari",
    "Traditional Handwork",
    "Indian Ethnic Wear",
    "Traditional Jewellery",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${roboto.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#1e1617]">
        <StoreProvider>
          <SiteChrome>{children}</SiteChrome>
        </StoreProvider>
      </body>
    </html>
  );
}
