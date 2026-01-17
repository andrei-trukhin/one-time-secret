import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import { I18nProvider } from "@/components/I18nProvider";
import { Locale } from "@/config/i18n";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "One time secret - share you secrets securily",
  description: "burn after read",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}>) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body className="antialiased">
        <I18nProvider>
          <Header />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
