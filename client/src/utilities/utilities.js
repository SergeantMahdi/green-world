export function toStandardLanguage(locale) {
    const langParts = locale.split("-");

    if (langParts.length > 1)
        return langParts[0].toLowerCase();
    return locale.toLowercase();
}