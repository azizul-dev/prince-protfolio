import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata = {
  title: "Prince Sarkar | Networking Engineer",
  description: "Portfolio of Prince Sarkar, a passionate Networking Engineer and engineering student at Satkhira Polytechnic Institute.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${firaCode.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <body>{children}</body>
    </html>
  );
}
