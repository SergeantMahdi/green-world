import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["en-Us", "fi-Fi", "fa-Ir"],
    defaultLocale: "en-Us",
    pathnames: {
        "/": "/",
        "/about": {
            "fi-Fi": "/tietoa-meista",
            "fa-Ir": "/درباره",
        },

        "/our-approach": {
            "fi-Fi": "/meidan-lähestymistapamme",
            "fa-Ir": "/رویکرد-ما",
        },
        "/contact": {
            "fi-Fi": "/ota-yhteytta",
            "fa-Ir": "/تماس-با-ما",
        },

    }
})