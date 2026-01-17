import type {Metadata} from "next";
import "./globals.css";
import React from "react";
import {I18nProvider} from "@/components/I18nProvider";
import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";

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
      <body className="antialiased min-h-screen flex flex-col">
        <I18nProvider>
          <Header />
          <main className="grow">
            {children}
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
