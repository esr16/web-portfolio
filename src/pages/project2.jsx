import Technologies from "../components/technologies.jsx";
import { useLang } from "../anglaisContexte.jsx";

export default function Project2() {
    const { t } = useLang();

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">{t("p2.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    {t("p2.subtitle")}
                </p>
                <Technologies tech1={"Zabbix"} tech2={"Docker"} tech3={"SNMPv2"} tech4={"VPN"} tech5={"Supervision"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.description")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p2.description")}
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.tech")}</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p2.docker.title")}</strong> {t("p2.docker.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p2.vpn.title")}</strong> {t("p2.vpn.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p2.snmp.title")}</strong> {t("p2.snmp.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p2.alerts.title")}</strong> {t("p2.alerts.text")}
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p2.dashboard.title")}</strong> {t("p2.dashboard.text")}
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.result")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p2.result")}
                    </p>
                </section>
            </div>
        </div>
    );
}