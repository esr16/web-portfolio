import Technologies from "../components/technologies.jsx";
import { useLang } from "../anglaisContexte.jsx";

export default function Project4() {
    const { t } = useLang();

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">{t("p4.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    {t("p4.subtitle")}
                </p>
                <Technologies tech1={"Node.js"} tech2={"React"} tech3={"Tailwind"} tech4={"JWT"} tech5={"Docker"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.description")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p4.description")}
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.tech")}</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p4.api.title")}</strong> {t("p4.api.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p4.front.title")}</strong> {t("p4.front.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p4.jwt.title")}</strong> {t("p4.jwt.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p4.docker.title")}</strong> {t("p4.docker.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p4.devops.title")}</strong> {t("p4.devops.text")}
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.result")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p4.result")}
                    </p>
                </section>
            </div>
        </div>
    );
}