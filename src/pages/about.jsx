export default function About() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">À propos</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <p className="leading-relaxed text-accent">
                    Élève au CESI depuis trois ans au sein du CESI Strasbourg, j'ai pu explorer de nombreux domaines de l'informatique :
                    bases de données, programmation orientée objet, systèmes embarqués, réseaux et systèmes,
                    développement wew, Big Data et bien plus encore.
                </p>
                <p className="leading-relaxed text-accent">
                    Parmi toutes ces matières, ce sont les réseaux et les systèmes qui me passionnent le plus. J'apprécie leur
                    aspect concret : on y manipule de vrais équipements et on voit immédiatement le résultat de ce
                    que l'on met en place. C'est aussi un domaine qui demande à la fois des compétences
                    techniques et un vrai savoir-faire, ce qui rend chaque projet très intéressant. J'ai d'ailleurs
                    validé le CCNA 1 pour consolider mes bases. J'ai pour objectif de m'orienter vers les réseaux, systèmes et cybersécurité
                    car créer un système d'information c'est bien, le sécuriser c'est mieux.
                </p>
                <p className="leading-relaxed text-accent">
                    Je suis aujourd'hui à la recherche d'une opportunité dans les réseaux, systèmes et cybersécurité, pour
                    mettre en pratique mes compétences et continuer à progresser.
                </p>
            </div>
            <a
                href="/CV-elodie-simoncesi"
                download="CV-elodie-simoncesi.pdf"
                className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 px-6 py-3 text-accent transition hover:bg-taupe-500/20 hover:text-accent-soft"
            >
                Télécharger mon CV
            </a>-
        </div>

    );
}