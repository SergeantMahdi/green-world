import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from 'next-intl/server';
import { routing } from "@/libraries/i18n/routing";
import { notFound } from "next/navigation";
import "@/app/globals.css";

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

import { Inter, Noto_Serif, Vazirmatn } from "next/font/google";
import "@/app/globals.css";
import { toStandardLanguage } from "@/utilities/utilities";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

const inter = Inter({
    variable: "--next-font-inter",
    subsets: ["latin"],
});

const notoSerif = Noto_Serif({
    variable: "--next-font-noto-serif",
    subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
    variable: "--next-font-vazirmatn",
    subsets: ["arabic"],
});

export const metadata = {
    title: "Green World",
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
            className={`${inter.variable} ${notoSerif.variable} ${vazirmatn.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <NextIntlClientProvider>
                    <Navbar />
                    <main>
                        {children}
                    </main>
                    <Footer />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
