export function formatDate(value) {
    //return value;
    return new Intl.DateTimeFormat("fr-FR", { dateStyle: "short" })
        .format(new Date(value));
}