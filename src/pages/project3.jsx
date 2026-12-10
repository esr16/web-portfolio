import Technologies from "../components/technologies.jsx";

export default function Project3() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">Sécurisation d'un système d'information</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    Projet d'administration et de sécurisation du système d'information d'une entreprise
                    qui déménage et ouvre un second site
                </p>
                <Technologies tech1={"VMware"} tech2={"Windows Server"} tech3={"Active Directory"} tech4={"GPO"} tech5={"Zabbix"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Description du projet</h2>
                    <p className="leading-relaxed text-accent">
                        L'entreprise XANADU déménageait dans une nouvelle technopole et ouvrait un bureau distant
                        à Springfield, relié au site principal par une liaison VPN MPLS. Son directeur voulait un
                        système d'information stable, sécurisé et facile à administrer, pour éviter de subir une
                        attaque par rançongiciel. En équipe de 4, dont j'étais la cheffe de projet, nous devions
                        concevoir la nouvelle architecture et la démontrer avec une maquette fonctionnelle.
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Technologies et solutions mises en œuvre</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Virtualisation VMware :</strong> maquette complète du système d'information
                            sous forme de machines virtuelles (serveurs et postes clients Windows).
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Active Directory :</strong> conception du schéma de l'annuaire et mise en place
                            des services de domaine, de la résolution de noms et de l'adressage.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Stratégies de groupe (GPO) :</strong> mise en place de GPO pour sécuriser et
                            administrer les postes et les serveurs du domaine.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Partages de fichiers :</strong> dossiers partagés par service avec des droits
                            d'accès adaptés aux besoins de chaque équipe.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Supervision Zabbix :</strong> surveillance des serveurs et des hôtes pour détecter
                            rapidement les anomalies.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Pare-feu et liaison inter-sites :</strong> filtrage des flux et connexion entre
                            le site principal et le site distant.
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Résultat</h2>
                    <p className="leading-relaxed text-accent">
                        La maquette était entièrement fonctionnelle lors de la démonstration : l'ensemble des
                        éléments mis en place fonctionnait comme prévu.
                    </p>
                </section>
            </div>
        </div>
    );
}