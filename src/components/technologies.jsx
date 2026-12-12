export default function Technologies({ tech1, tech2, tech3, tech4, tech5 }) {
    return (
        <article>
            <ul className="flex flex-wrap justify-center gap-2 rounded-lg border px-6 py-4 border-white/20 bg-white/10">
                {tech1 && <li className="rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-accent-soft">{tech1}</li>}
                {tech2 && <li className="rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-accent-soft">{tech2}</li>}
                {tech3 && <li className="rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-accent-soft">{tech3}</li>}
                {tech4 && <li className="rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-accent-soft">{tech4}</li>}
                {tech5 && <li className="rounded-full bg-stone-200 px-3 py-1 text-xs font-medium text-accent-soft">{tech5}</li>}
            </ul>
        </article>
    )
}