import type { Metadata } from "next";
import { Righteous } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const righteous = Righteous({
  weight: "400",
  variable: "--font-righteous",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Piercing Tattoo Studio",
    template: "%s | Piercing Tattoo",
  },
  description: "Creative tattoo and piercing studio with experienced resident artists.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${righteous.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
