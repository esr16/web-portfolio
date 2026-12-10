export default function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-taupe-500/20 bg-taupe-500/20 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <a href="#" className="text-lg font-bold text-accent-soft transition hover:text-accent">
                    Mon Portfolio
                </a>

                <ul className="flex gap-15 text-sm">
                    <li><a href="#about" className="text-accent transition hover:text-accent-soft">À propos</a></li>
                    <li><a href="#projects" className="text-accent transition hover:text-accent-soft">Projets</a></li>
                    <li><a href="#contact" className="text-accent transition hover:text-accent-soft">Contact</a></li>
                </ul>
            </nav>
        </header>
    )
}