import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/baloo-tamma-2/700.css";
import "@fontsource/baloo-tamma-2/800.css";
import "./globals.css";

const bebas = localFont({
  src: "./fonts/BebasNeue-Regular.woff2",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "House of Sabor | Cuban sandwiches crafted with flavour, Bengaluru",
  description:
    "House of Sabor makes Cuban-pressed sandwiches, wings and loaded fries in Bengaluru. A little chaos, a lot of flavour.",
  icons: { icon: "/brand/logo-on-dark.svg" },
};

export const viewport: Viewport = {
  themeColor: "#100F0D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bebas.variable}>
      <body>{children}</body>
    </html>
  );
}
