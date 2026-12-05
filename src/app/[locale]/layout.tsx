import type {Metadata} from "next";
import "./globals.css";
import React from "react";
import {Nunito} from "next/font/google";

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});
import {I18nProvider} from "@/components/I18nProvider";
import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://one-time-secret.net"),
  title: "One-Time Secret - Share your secrets securely",
  description: "Share sensitive information securely with self-destructing links. Your secrets are encrypted and deleted after being read.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "One-Time Secret - Share your secrets securely",
    description: "Share sensitive information securely with self-destructing links.",
    images: [
      {
        url: "/fav.png",
        width: 512,
        height: 512,
        alt: "One-Time Secret Logo",
      },
    ],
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
    <html lang={locale} className={nunito.variable}>
      <body className="antialiased min-h-screen flex flex-col font-nunito">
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
