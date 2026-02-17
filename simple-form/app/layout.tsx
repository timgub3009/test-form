/**
 * Модуль определяет общую ui-структуру приложения, оборачивая все страницы в провайдер стора.
 */

import { StoreProvider } from "@/components/StoreProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-slate-50 text-slate-800 antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
