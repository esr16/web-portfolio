import Technologies from "../components/technologies.jsx";

export default function Project1() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">Réseaux</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    Projet réseau qui consistait à installer et améliorer des réseaux dans la ville fictive Funkytown
                </p>
                <Technologies tech1={"Cisco"} tech2={"DHCP"} tech3={"VLAN"} tech4={"Etherchannel"} tech5={"IPV4 / IPV6"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Description du projet</h2>
                    <p className="leading-relaxed text-accent">
                        Dans le cadre de ce projet, réalisé sur Cisco Packet Tracer en équipe de 3, nous devions
                        répondre aux besoins numériques de plusieurs organisations de la ville fictive de Funkytown :
                        l'entreprise eXia, la bibliothèque municipale, le groupe Engie et l'entreprise Digiplex.
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Technologies et solutions mises en œuvre</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>VLAN et VTP :</strong> segmentation des réseaux par service avec propagation des VLAN via VTP.
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Routage inter-VLAN :</strong> communication entre les VLAN via le routeur (router-on-a-stick) et via un switch layer 3.
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>EtherChannel :</strong> agrégation des liaisons entre les switchs des différents étages du bâtiment Digiplex pour gagner en débit et en redondance.
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Services réseau :</strong> DHCP et DNS pour automatiser l'adressage et résoudre les noms.
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Sécurisation et administration :</strong> accès physiques protégés et
                            administration à distance des équipements en SSH.
                        </li>
                        <li className="rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>IPv6 et tunnel :</strong> interconnexion du bureau eXia avec le cloud grâce à un
                            tunnel IPv6 vers un serveur d'administration Meraki.
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border  border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Résultat</h2>
                    <p className="leading-relaxed text-accent">
                        La maquette finale était globalement fonctionnelle et respectait le cahier des charges.
                        La seule difficulté rencontrée a été la connexion SSH à certains switchs, ce qui m'a
                        appris à tester chaque configuration pas à pas avant d'avancer.
                    </p>
                </section>
            </div>
        </div>
    );
}