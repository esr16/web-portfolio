import Technologies from "../components/technologies.jsx";

export default function Project5() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">Recherche opérationnelle</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    Projet d'optimisation de tournées de livraison pour limiter les déplacements et la
                    consommation des véhicules
                </p>
                <Technologies tech1={"Python"} tech2={"Jupyter"} tech3={"Théorie des graphes"} tech4={"Complexité"} tech5={"Optimisation"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Description du projet</h2>
                    <p className="leading-relaxed text-accent">
                        Dans le cadre du module de recherche opérationnelle en 3ᵉ année au CESI, nous répondions
                        à un appel à manifestation d'intérêt de l'ADEME sur la mobilité intelligente. Le problème :
                        calculer sur un réseau routier une tournée qui relie un ensemble de villes puis revient
                        à son point de départ, en minimisant la durée totale du trajet.
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Démarche et solutions mises en œuvre</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Modélisation formelle :</strong> représentation du réseau routier sous forme de
                            graphe, définition du problème et de la fonction à optimiser.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Analyse de complexité :</strong> étude théorique de la difficulté du problème
                            pour justifier le recours à des méthodes de résolution adaptées.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Contraintes supplémentaires :</strong> prise en compte de contraintes
                            réalistes (par exemple plusieurs véhicules, fenêtres de temps ou routes restreintes).
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Résolution en Python :</strong> génération d'instances aléatoires et
                            implémentation d'au moins deux méthodes de résolution différentes.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Étude expérimentale :</strong> plan d'expérience et analyse statistique pour
                            comparer les performances et les limites des algorithmes.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Livrables :</strong> notebooks Jupyter présentant la démarche et le code,
                            puis soutenance orale des résultats.
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Résultat</h2>
                    <p className="leading-relaxed text-accent">
                        À compléter : les algorithmes retenus, ce que l'étude expérimentale a montré, et une difficulté rencontrée.
                    </p>
                </section>
            </div>
        </div>
    );
}