import Technologies from "../components/technologies.jsx";
import { useLang } from "../anglaisContexte.jsx";

export default function Project5() {
    const { t } = useLang();

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">{t("p5.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    {t("p5.subtitle")}
                </p>
                <Technologies tech1={"Python"} tech2={"Jupyter"} tech3={t("p5.tech3")} tech4={t("p5.tech4")} tech5={t("p5.tech5")}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.description")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p5.description")}
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("p5.section.approach")}</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p5.model.title")}</strong> {t("p5.model.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p5.complexity.title")}</strong> {t("p5.complexity.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p5.constraints.title")}</strong> {t("p5.constraints.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p5.python.title")}</strong> {t("p5.python.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p5.experiment.title")}</strong> {t("p5.experiment.text")}
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.result")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p5.result")}
                    </p>
                </section>
            </div>
        </div>
    );
}