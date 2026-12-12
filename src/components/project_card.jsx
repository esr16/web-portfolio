export default function Carte({ titre, description, lien, image }) {
    return (
        <a
            href={lien}
            className="group flex w-full max-w-xs flex-col overflow-hidden rounded-xl border border-taupe-500/20 bg-taupe-500/10 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-accent/60 sm:w-72"
        >
            <div className="p-4 pb-0">
                <img
                    src={image}
                    alt={titre}
                    className="aspect-4/3 w-full rounded-lg object-cover"
                />
            </div>
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-accent group-hover:text-accent-soft">{titre}</h3>
                <p className="mt-2 text-accent-soft">{description}</p>
            </div>
        </a>
    )
}