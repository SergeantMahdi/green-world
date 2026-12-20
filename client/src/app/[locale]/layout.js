import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from 'next-intl/server';
import { routing } from "@/libraries/i18n/routing";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { toStandardLanguage } from "@/utilities/utilities";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const language = toStandardLanguage(locale);
    return (

        <div
            dir={language === "fa" ? "rtl" : "ltr"}
            lang={language}>
            <NextIntlClientProvider>
                <Navbar />
                <main>
                    {children}
                </main>
                <Footer />
            </NextIntlClientProvider>
        </div>
    );
}
