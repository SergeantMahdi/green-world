import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["en-Us", "fi-Fi", "fa-Ir"],
    defaultLocale: "en-Us",
    pathnames: {
        "/": "/",
        "about": {
            "fi-Fi": "Noin",
            "fa-Ir": "درباره",
        },

        "our-approach": {
            "fi-Fi": "Noin",
            "fa-Ir": "رویکرد-ما",
        },
        "our-approach": {
            "fi-Fi": "meidän-lähestymistapamme",
            "fa-Ir": "رویکرد-ما",
        },
        "contact": {
            "fi-Fi": "ota-yhteyttä",
            "fa-Ir": "تماس-بگیرید",
        },

    }
})