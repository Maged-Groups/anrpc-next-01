import TopNavbar from "@/layout/TopNavbar";
import Footer from "@/layout/Footer";

import "./globals.css";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
