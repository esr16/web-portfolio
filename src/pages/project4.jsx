import Technologies from "../components/technologies.jsx";

export default function Project4() {
    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16">
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <h1 className="text-5xl text-accent-soft">Application distribuée</h1>
                <div className="h-1 w-16 rounded-full bg-accent" />
                <p className="mt-4 max-w-2xl text-accent">
                    Projet de développement d'une application web avec une API REST, un frontend et une
                    authentification sécurisée, déployée avec Docker
                </p>
                <Technologies tech1={"Node.js"} tech2={"React"} tech3={"Tailwind"} tech4={"JWT"} tech5={"Docker"}/>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Description du projet</h2>
                    <p className="leading-relaxed text-accent">
                        Dans le cadre du module de développement d'applications distribuées en 3ᵉ année au CESI,
                        nous devions concevoir une application web dont le frontend, le backend et la base de
                        données sont dissociés, tout en adoptant une démarche DevOps : travail collaboratif sur
                        Git, conteneurisation et déploiement reproductible.
                    </p>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Technologies et solutions mises en œuvre</h2>
                    <ul className="flex flex-col gap-2 text-accent">
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>API REST avec Node.js :</strong> conception du backend, échanges de données
                            au format JSON et accès à la base de données.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Frontend React et Tailwind :</strong> développement de composants réutilisables,
                            utilisation des hooks et mise en forme avec Tailwind.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Authentification JWT :</strong> connexion sécurisée par jetons, avec contrôle
                            d'accès côté API et côté interface.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Docker et Docker Compose :</strong> conteneurisation du frontend, du backend
                            et de la base de données pour lancer l'application à l'identique sur n'importe quel serveur.
                        </li>
                        <li className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-4">
                            <strong>Méthodes DevOps :</strong> workflow Git avec branches et commits normalisés,
                            suivi des tâches avec des issues et revues de code par pull request.
                        </li>
                    </ul>
                </section>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border border-taupe-500/20 bg-taupe-500/10 p-6 sm:p-8">
                <section className="space-y-4">
                    <h2 className="text-2xl text-accent-soft">Résultat</h2>
                    <p className="leading-relaxed text-accent">
                        À compléter : ce qui fonctionnait à la fin, la difficulté rencontrée et ce que tu en as appris.
                    </p>
                </section>
            </div>
        </div>
    );
}