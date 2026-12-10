import imageTest from '../assets/image-test.jpg'

export default function Carte({ titre, description, lien }) {
    return (
        <a
            href={lien}
            className="group flex w-80 min-h-96 flex-col overflow-hidden rounded-xl border border-taupe-500/20 bg-taupe-500/10 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-accent/60"
        >
            <img src={imageTest} alt={titre} className="h-48 w-full object-cover px-6 py-6" />
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-accent group-hover:text-accent-soft">{titre}</h3>
                <p className="mt-2 text-accent-soft">{description}</p>
            </div>
        </a>
    )
}