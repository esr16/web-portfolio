// ✏️ Modifie uniquement ce fichier pour personnaliser ton portfolio.

export const profile = {
  name: 'Ton Nom',
  title: 'Développeur Web Front-end',
  tagline:
    "Je conçois des interfaces modernes, rapides et accessibles avec React et Tailwind CSS.",
  about: [
    "Passionné par le web, je transforme des idées en produits simples à utiliser. J'aime le code propre, le design soigné et apprendre en continu.",
    "En dehors du code, j'aime la photo, la randonnée et contribuer à des projets open source.",
  ],
  email: 'ton.email@exemple.com',
  location: 'Strasbourg, France',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ton-pseudo' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ton-pseudo' },
  ],
}

export const skills = [
  { group: 'Front-end', items: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS'] },
  { group: 'Outils', items: ['Git & GitHub', 'Vite', 'Figma', 'npm'] },
  { group: 'Bonnes pratiques', items: ['Responsive design', 'Accessibilité', 'SEO de base', 'Performance'] },
]

export const projects = [
  {
    title: 'Application météo',
    description: "Recherche de villes et prévisions sur 5 jours via une API publique, avec thème clair/sombre.",
    tags: ['React', 'API REST', 'Tailwind'],
    demo: '#',
    code: '#',
  },
  {
    title: 'Gestionnaire de tâches',
    description: "Liste de tâches avec filtres, persistance locale et glisser-déposer.",
    tags: ['React', 'LocalStorage', 'Hooks'],
    demo: '#',
    code: '#',
  },
  {
    title: 'Site vitrine restaurant',
    description: "Site responsive avec menu dynamique et formulaire de réservation.",
    tags: ['React', 'Tailwind', 'Vite'],
    demo: '#',
    code: '#',
  },
]
