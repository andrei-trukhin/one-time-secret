import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import { I18nProvider } from "@/components/I18nProvider";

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
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body className="antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
