import type { Metadata } from "next";
import { Crimson_Pro, Jost } from "next/font/google";
import "./globals.css";

const serif = Crimson_Pro({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const sans = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AngelB Beauty Studio · Braids in Arlington, TX",
  description:
    "Angel is a licensed cosmetologist in Arlington, Texas who specializes in braids: 22 styles including knotless, miracle knotless, boho, stitch, box and Bora braids. Also lashes, makeup, relaxers and facials.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
