import Technologies from "../components/technologies.jsx";
import NavBar from "../components/navbar.jsx";

export default function Project2() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">Supervision réseau</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    Projet de stage de 2ᵉ année consistant à mettre en place la supervision du réseau d'un client avec Zabbix
                </p>
                <Technologies tech1={"Zabbix"} tech2={"Docker"} tech3={"SNMPv2"} tech4={"VPN"} tech5={"Supervision"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Description du projet</h2>
                    <p className="leading-relaxed text-accent">
                        Lors de mon stage de deuxième année en entreprise, j'ai mené seule un projet de supervision
                        du réseau d'un client avec Zabbix : surveiller l'état de ses équipements et détecter
                        rapidement les anomalies.
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Technologies et solutions mises en œuvre</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Zabbix et Docker :</strong> déploiement du serveur de supervision dans des conteneurs Docker.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>VPN :</strong> connexion sécurisée au réseau du client pour superviser ses équipements à distance.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>SNMPv2 :</strong> collecte des informations des switchs et des routeurs via des requêtes SNMP.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Alertes :</strong> détection des équipements éteints ou injoignables, et surveillance du trafic
                            entrant et sortant des routeurs avec des seuils d'alerte.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Tableau de bord et carte réseau :</strong> un tableau de bord pour l'équipe, et une carte
                            positionnant switchs et routeurs pour que le client voie l'état de son réseau en un coup d'œil.
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Résultat</h2>
                    <p className="leading-relaxed text-accent">
                        La supervision surveillait les switchs et les routeurs du client, avec des alertes et une carte
                        lisible par des non informaticiens. Le projet a été jugé suffisamment abouti pour que sa vente
                        au client soit envisagée.
                    </p>
                </section>
            </div>
        </div>
    );
}