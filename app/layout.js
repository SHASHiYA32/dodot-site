import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--display", axes: ["opsz"] });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--body" });

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#17142B" };

export const metadata = {
  title: "DoDot – tasks and a private diary in one app",
  description:
    "DoDot keeps your day's tasks and a PIN-locked diary in one calm Android app. Free APK download.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
