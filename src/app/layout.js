import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Briconnix - Every Business, One Network.",
  description:
    "Beautiful, customizable store websites for businesses. Share your products and services with customers.",
  keywords: "business, store, online shop, products, services, briconnix",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${figtree.variable} antialiased font-figtree`}
        style={{ backgroundColor: "#F8F8F8" }}
      >
        {children}
      </body>
    </html>
  );
}
