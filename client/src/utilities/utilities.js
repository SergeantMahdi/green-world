export function toStandardLanguage(locale) {
    if (typeof (locale) !== "string")
        return null;
    const langParts = locale.split("-");

    if (langParts.length > 1)
        return langParts[0].toLowerCase();
    return locale.toLowerCase();
}

export function checkTextInputIsValid(input) {
    if (!input || input.length === 0) {
        return false;
    }

    return true;
}