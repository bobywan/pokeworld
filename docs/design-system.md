# Design system

Conventions de style propres à Pokeworld. Les tokens sont dans le bloc `@theme` de [app/globals.css](../app/globals.css) (Tailwind v4, pas de `tailwind.config.js`).

- Utiliser les tokens du projet plutôt que les valeurs Tailwind par défaut : couleurs `surface`, `brand`, `text-*` ; rayons `rounded-card`, `rounded-badge`, `rounded-input` ; ombres `shadow-card`, `shadow-card-hover`.
- `font-pokemon` (Press Start 2P) pour les titres décoratifs, `font-sans` pour le corps.
- Pas de valeur arbitraire `[...]` si un token équivalent existe.
- Mobile-first : styles de base pour mobile, puis `sm:`, `md:`, `lg:`, `xl:`.
- Couleurs de type : toujours `TYPE_COLORS[type]` de [lib/constants.ts](../lib/constants.ts), jamais une couleur écrite dans le JSX.
- Classes dynamiques : `cn()` de [lib/cn.ts](../lib/cn.ts), pas de gabarits de chaîne.
