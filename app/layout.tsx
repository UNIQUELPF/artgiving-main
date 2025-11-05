// app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./_components/theme-provider";
import { LocaleProvider } from "./i18n/locale-context";
import { getRequestedLocale } from "./i18n/get-locale";
import { getMessages } from "./i18n/messages";
import { localeMeta } from "./i18n/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestedLocale();
  const messages = getMessages(locale);
  const htmlLang = localeMeta[locale]?.htmlLang ?? "zh-Hans";

  return (
    <html lang={htmlLang} data-theme="light">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LocaleProvider locale={locale} messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
