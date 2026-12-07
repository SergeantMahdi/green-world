export function toStandardLanguage(locale) {
    console.log(locale);

    const langParts = locale.split("-");
    console.log(langParts);

    if (langParts.length > 1)
        return langParts[0].toLowerCase();
    return locale.toLowercase();
}