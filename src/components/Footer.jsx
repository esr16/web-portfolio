import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} {profile.name}. Fait avec React & Tailwind CSS.
    </footer>
  )
}
