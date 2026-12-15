
import "./globals.css";

export const metadata = {
  title: "The Museum of Digital Infinity | Ashika N. Jayasiri",
  description:
    "Beyond Time. Beyond Limits. An immersive digital museum exploring creativity, artificial intelligence and infinite possibilities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
