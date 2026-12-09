import { Fraunces, Manrope } from "next/font/google";
import { AuthProvider } from "@/app/auth";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: "normal",
  display: "swap",
  variable: "--font-body",
});

const fraunces = Fraunces({
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700"],
  style: "normal",
  display: "swap",
  variable: "--font-heading",
});

export const metadata = {
  title: "Сыроварня",
  description: "Учёт сырья, партий сыра и задач аффинажа",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
