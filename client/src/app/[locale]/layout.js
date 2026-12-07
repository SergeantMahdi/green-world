import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from 'next-intl/server';

import { routing } from "@/libraries/i18n/routing";
import { notFound } from "next/navigation";
import "@/app/globals.css";

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { toStandardLanguage } from "@/utilities/utilities";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Green World | Home",
    description: "Green World is a small startup based in Finland. and it's plan is to make reforestation cheaper and easier than the traditional one",
};

export default async function RootLayout({ children, params }) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const language = toStandardLanguage(locale);
    return (
        <html
            dir={language === "fa" ? "rtl" : "ltr"}
            lang={language}
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <NextIntlClientProvider>
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
