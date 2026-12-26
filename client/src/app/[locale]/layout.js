import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from "@/libraries/i18n/routing";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { toStandardLanguage } from "@/utilities/utilities";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Toaster } from "sonner";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const translate = await getTranslations({ locale, namespace: "Metadata" });

    return {
        title: {
            default: translate("layout.title"),
            template: "%s",
        },
        description: translate("layout.description"),
    };
}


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
                <Toaster position="top-right" richColors offset={{ top: 60 }} />
                <main>
                    {children}
                </main>
                <Footer />
            </NextIntlClientProvider>
        </div>
    );
}
