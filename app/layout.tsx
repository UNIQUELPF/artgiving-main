// app/layout.tsx
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "./_components/theme-provider";
import { LocaleProvider } from "./i18n/locale-context";
import { getRequestedLocale } from "./i18n/get-locale";
import { getMessages } from "./i18n/messages";
import { localeMeta } from "./i18n/config";

const inter = localFont({
  src: [
    {
      path: "../public/fonts/Inter-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Inter-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Inter-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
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
    <html lang={htmlLang} suppressHydrationWarning>
      <body className={`${inter.className} ${inter.variable} antialiased`}>
        <LocaleProvider locale={locale} messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
