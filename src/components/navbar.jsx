import { useLang } from "../anglaisContexte.jsx";

export default function Navbar() {
    const { lang, setLang, t } = useLang();

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-taupe-500/20 bg-taupe-500/20 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <a href="#/" className="text-lg font-bold text-accent-soft transition hover:text-accent">
                    {t("home.title")}
                </a>

                <ul className="flex gap-15 text-sm">
                    <li><a href="#/contact" className="text-accent transition hover:text-accent-soft">{t("nav.contact")}</a></li>
                    <li><a href="#/about" className="text-accent transition hover:text-accent-soft">{t("nav.about")}</a></li>
                    <li>
                        <button
                            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                            className="rounded-lg border border-taupe-500/20 bg-taupe-500/10 px-3 py-1 text-accent transition hover:text-accent-soft"
                        >
                            {lang === "fr" ? "EN" : "FR"}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    )
}