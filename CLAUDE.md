# Instructions de build

## Pipeline

Ce projet suit un pipeline en 3 étapes via des skills Claude Code :

1. `/da-expert` — Génère la direction artistique (_design/)
2. `/build-components` — Génère les composants Astro depuis _design/
3. `/build-site` — Génère les pages depuis _content/

## Règles impératives

1. **CONTENU** : Chaque page .astro reprend mot pour mot le contenu
   du fichier `_content/page_XX` correspondant. Ne JAMAIS inventer de contenu.

2. **COMPOSANTS** : Utiliser le composant spécifié dans la directive
   `Component:` de chaque section du fichier de contenu.

3. **IMAGES** : Chaque Hero de page service/secteur DOIT avoir une `imageSrc`.
   Chaque page de plus de 4 sections DOIT avoir au moins 1 PhotoBreak
   ou ContentPhoto entre les sections pour varier le rythme visuel.
   Chaque `<img>` DOIT avoir un attribut `alt` descriptif (pas vide, pas le nom du fichier).

4. **NAVIGATION** : Lire `site.config.ts` pour la navigation.
   Ne JAMAIS hardcoder de liens dans Nav ou Footer.

5. **SEO** : Chaque page DOIT avoir :
   - `<title>` et `<meta description>` uniques
   - JSON-LD adapté au type de page (via `src/config/seo.ts` helpers)
   - Breadcrumb schema
   - `<link rel="canonical">`
   - `og:title` + `og:description` + `og:image`
   - Les pages légales : `noindex`

6. **CONFIG CLIENT** : Toute donnée client (téléphone, email, adresse, nom)
   DOIT être lue depuis `site.config.ts`. Ne JAMAIS hardcoder.

7. **SITEMAP** : Consulter `_content/sitemap.md` AVANT de créer les pages.
   Respecter les slugs, le maillage, et les templates indiqués.

8. **TAILWIND** : Utiliser les classes Tailwind mappées depuis les tokens.
   Ne JAMAIS utiliser de hex raw (`bg-[#FF5A1F]`). Utiliser les tokens (`bg-brand-primary`).

## Ordre de build

1. Lire `site.config.ts` + `_content/sitemap.md`
2. Créer/mettre à jour Nav.astro et Footer.astro depuis `site.config.ts`
3. Créer les pages dans l'ordre du sitemap
4. Pour chaque page : lire `_content/page_XX`, utiliser les composants indiqués
5. `npm run build` — zéro erreur
6. Vérifier : chaque page a title + description + JSON-LD + images + alt text

## JSON-LD par type de page

| Type | Schemas |
|------|---------|
| Homepage | `organizationSchema()` |
| Service | `serviceSchema()` + `faqSchema()` + `breadcrumbSchema()` |
| Secteur | `serviceSchema()` + `faqSchema()` + `breadcrumbSchema()` |
| À propos | `organizationSchema()` + `breadcrumbSchema()` |
| Contact | `localBusinessSchema()` + `breadcrumbSchema()` |
| Blog article | `articleSchema()` + `breadcrumbSchema()` |
| Pages légales | `breadcrumbSchema()` + noindex |
