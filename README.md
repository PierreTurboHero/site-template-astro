# Site Template Astro

Template de base pour sites clients — pipeline `/da-expert` → `/build-components` → `/build-site`.

## Prérequis

- Node.js 18+
- Claude Code avec les skills `da-expert`, `build-components`, `build-site`
- Compte Cloudflare (pour le déploiement)

## Nouveau client — Quick Start

### 1. Créer le repo

```bash
gh repo create mon-org/client-site --template pedrolane/site-template-astro --clone
cd client-site
```

### 2. Remplir les références

Placer dans `_references/` :
- `infos-entreprise.md` — Identité, offre, pricing, cibles
- `charte-editoriale.md` — Ton de voix, vocabulaire
- `personas.md` — Buyer personas par segment

### 3. Direction artistique

```
/da-expert nom-client
```

Produit dans `_design/` : `design-tokens.json`, `brand-guidelines.md`, `component-reference.md`, `preview.html`.

### 4. Générer les composants

```
/build-components
```

Génère : `tailwind.config.mjs`, `global.css`, `fonts.css`, 38 composants Astro, `site.config.ts`, `seo.ts`, `BaseLayout.astro`.

### 5. Préparer le contenu

Placer dans `_content/` :
- `sitemap.md` — Arborescence + slugs + maillage
- `page_01_homepage.md`, `page_02_service.md`, etc.

### 6. Générer les pages

```
/build-site
```

Génère toutes les pages, vérifie le SEO, déploie sur Cloudflare Pages.

## Structure

```
_references/     → Stratégie & contenu client
_design/         → Direction artistique (produit par /da-expert)
_content/        → Contenu validé (depuis Notion)
site/            → Site Astro
  site.config.ts → Source unique de vérité client
  src/config/    → SEO helpers (JSON-LD)
  src/layouts/   → BaseLayout avec SEO intégré
  src/components/→ Composants (produits par /build-components)
  src/pages/     → Pages (produites par /build-site)
```
