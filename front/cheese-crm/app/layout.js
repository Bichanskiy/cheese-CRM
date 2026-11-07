import { Manrope, Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";


const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ['400', '700'],
  style: 'normal',
  display: 'swap',
});

export const metadata = {
  title: "Сыроварня",
  description: "Варим сыр и т.д.",
};

export default function RootLayout({ children }) {
  
  return (
    <html lang="en" style={{backgroundColor: "#ededed"}}>
      <body className={manrope.className}>
        {children}
      </body>
    </html>
  );
}