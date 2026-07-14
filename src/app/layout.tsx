import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/providers/AppProviders";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ленинградский вокзал — Иммерсивный опыт",
  description:
    "Футуристический цифровой опыт Ленинградского вокзала. Реконструкция 2026, архитектура, транспорт и история первого вокзала Москвы.",
  keywords: ["Ленинградский вокзал", "Москва", "реконструкция", "2026", "транспорт"],
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body className="bg-void font-body text-text antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
