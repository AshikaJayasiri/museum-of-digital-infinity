
import "./globals.css";
import LanguageSwitch from "./LanguageSwitch";

export const metadata = {
  title: "The Museum of Digital Infinity | Ashika N. Jayasiri",
  description:
    "Beyond Time. Beyond Limits. An immersive digital museum exploring creativity, artificial intelligence and infinite possibilities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><LanguageSwitch>{children}</LanguageSwitch></body>
    </html>
  );
}

