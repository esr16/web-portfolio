import { useLang } from "../anglaisContexte.jsx";

export default function Contact() {
    const { t } = useLang();
    return (
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 pb-16 text-center">
            <div className="flex flex-col items-center gap-4 py-12">
                <h1 className="text-5xl text-accent-soft">{t("contact.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    {t("contact.description")}
                </p>
            </div>

            <ul className="flex w-full max-w-md flex-col gap-4">
                <li>
                    <a
                        href="mailto:elodiesimon00@gmail.com"
                        className="flex flex-col gap-1 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 text-accent transition hover:bg-taupe-500/20"
                    >
                        <span className="text-sm text-accent-soft">Email</span>
                        <span className="text-lg">elodiesimon00@gmail.com</span>
                    </a>
                </li>
                <li>
                    <a
                        href="tel:+33677896493"
                        className="flex flex-col gap-1 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 text-accent transition hover:bg-taupe-500/20"
                    >
                        <span className="text-sm text-accent-soft">{t("contact.phone")}</span>
                        <span className="text-lg">06 77 89 64 93</span>
                    </a>
                </li>
            </ul>
        </div>
    );
}