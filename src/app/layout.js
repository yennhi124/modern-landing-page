import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "NextGen - Landing Page",
  description: "Xây dựng website tuyệt đỉnh chỉ trong vài phút",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi"suppressHydrationWarning>  {/* ← Quan trọng để tránh warning */}
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}