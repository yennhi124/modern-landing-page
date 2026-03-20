"use client";
import { ThemeProvider } from "next-themes";

export function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"             // ← Bắt buộc: dùng class .dark trên <html>
      defaultTheme="system"         // Hoặc "light" nếu muốn mặc định light
      enableSystem                  // Hỗ trợ theo system preference
      disableTransitionOnChange     // Optional: tắt animation chuyển theme để mượt hơn
    >
      {children}
    </ThemeProvider>
  );
}