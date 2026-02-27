# Contenu

Placer ici le contenu validé, exporté depuis Notion.

## Fichiers attendus

- **sitemap.md** — Arborescence complète du site avec slugs, types de pages, et maillage interne
- **page_01_homepage.md** — Contenu de la homepage
- **page_02_[service].md** — 1 fichier par page service
- **page_XX_[secteur].md** — 1 fichier par page secteur
- etc.

## Format des fichiers de contenu

```markdown
---
title: "Titre SEO"
description: "Meta description (150-160 caractères)"
slug: /slug/
type: service | secteur | utilitaire | legal | blog
---

## S1. Hero
- **Component**: Hero (avec image)
- **Image**: hero-nom.jpg | "Description alt"
- **Label**: Label
- **Title**: Titre H1
- **Description**: Sous-titre
- **Stats**: Valeur1 / Label1 | Valeur2 / Label2
- **CTA**: Texte bouton | /lien/

## S2. Section
- **Component**: SectionHeader + ServiceCard grid (3 colonnes)

### 01 — Titre
Description.
Features: Feature 1, Feature 2

## BREAK
- **Component**: PhotoBreak
- **Image**: photo.jpg | "Description alt"

## S3. FAQ
- **Component**: FAQ

### Q: Question ?
Réponse.
```

Les directives `Component:` sont optionnelles mais recommandées pour un résultat précis.
