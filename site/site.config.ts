export const siteConfig = {
  // ===== IDENTITÉ =====
  name: '',             // Nom commercial (ex: 'SysProject')
  legalName: '',        // Raison sociale (ex: 'SYS-PROJECT')
  legalForm: '',        // Forme juridique (ex: 'SASU')
  siren: '',            // SIREN (ex: '911 449 676')
  siret: '',            // SIRET (ex: '911 449 676 00000')

  // ===== URLs =====
  url: '',              // URL du site (ex: 'https://sys-project.fr')

  // ===== CONTACT =====
  phone: '',            // Format international (ex: '+33667497838')
  phoneDisplay: '',     // Format affiché (ex: '+33 6 67 49 78 38')
  email: '',            // Email de contact (ex: 'contact@sys-project.fr')

  // ===== ADRESSE =====
  address: {
    street: '',
    city: '',
    zip: '',
    region: '',
    country: 'FR',
  },

  // ===== FONDATEUR =====
  founder: {
    name: '',
    role: '',           // Ex: 'Président', 'Gérant'
  },

  // ===== BRANDING =====
  logo: {
    text: ['', ''],     // [partie1, partie2_colorée] — ex: ['SYS', 'PROJECT']
  },

  // ===== FORMULAIRES =====
  formspree: {
    contact: '',        // ID Formspree du formulaire contact
    diagnostic: '',     // ID Formspree du formulaire diagnostic
  },

  // ===== SEO =====
  locale: 'fr_FR',
  ogDefaultImage: '/images/og-default.jpg',
  foundingDate: '',     // Format ISO (ex: '2022-01-01')

  // ===== NAVIGATION =====
  // Rempli automatiquement par /build-site depuis _content/sitemap.md
  navigation: {
    main: [
      // { label: 'Service', href: '/service/', children: [...] },
      // { label: 'À propos', href: '/a-propos/' },
      // { label: 'Contact', href: '/contact/' },
    ] as { label: string; href: string; children?: { label: string; href: string }[] }[],
    footer: {
      services: [] as { label: string; href: string }[],
      secteurs: [] as { label: string; href: string }[],
      entreprise: [] as { label: string; href: string }[],
    },
    legal: [
      { href: '/mentions-legales/', label: 'Mentions légales' },
      { href: '/politique-confidentialite/', label: 'Politique de confidentialité' },
    ],
  },
};
