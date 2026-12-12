import { useLang } from "../anglaisContexte.jsx";

export default function About() {
    const { t } = useLang();

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">{t("about.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <p className="leading-relaxed text-accent">
                    {t("about.p1")}
                </p>
                <p className="leading-relaxed text-accent">
                    {t("about.p2")}
                </p>
                <p className="leading-relaxed text-accent">
                    {t("about.p3")}
                </p>
            </div>
            <a
                href="/cv-elodie-simon.pdf"
                download="cv-elodie-simon.pdf"
                className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 px-6 py-3 text-accent transition hover:bg-taupe-500/20 hover:text-accent-soft"
            >
                {t("cv.download")}
            </a>
        </div>

    );
}