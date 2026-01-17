import type {Metadata} from "next";
import Script from "next/script";
import "./globals.css";
import React from "react";
import {I18nProvider} from "@/components/I18nProvider";
import {Header} from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("https://one-time-secret.net"),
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
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5799088733506001"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased">
        <I18nProvider>
          <Header />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
