import Technologies from "../components/technologies.jsx";
import { useLang } from "../anglaisContexte.jsx";

export default function Project1() {
    const { t } = useLang();

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">{t("p1.title")}</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    {t("p1.subtitle")}
                </p>
                <Technologies tech1={"Cisco"} tech2={"DHCP"} tech3={"VLAN"} tech4={"Etherchannel"} tech5={"IPV4 / IPV6"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.description")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p1.description")}
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.tech")}</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.vlan.title")}</strong> {t("p1.vlan.text")}
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.intervlan.title")}</strong> {t("p1.intervlan.text")}
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.etherchannel.title")}</strong> {t("p1.etherchannel.text")}
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.services.title")}</strong> {t("p1.services.text")}
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.security.title")}</strong> {t("p1.security.text")}
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>{t("p1.ipv6.title")}</strong> {t("p1.ipv6.text")}
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">{t("section.result")}</h2>
                    <p className="leading-relaxed text-accent">
                        {t("p1.result")}
                    </p>
                </section>
            </div>
        </div>
    );
}