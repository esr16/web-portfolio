import imageTest from '../assets/image-test.jpg'

export default function Carte({ titre, description }) {
    return (
        <article className="m-8 max-w-sm rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-white">{titre}</h3>
            <p className="mt-2 text-slate-400">{description}</p>
            <img
                src={imageTest}
                alt="Capture d'écran du projet"
                className="h-48 w-full object-cover"
            />
        </article>
    )
}