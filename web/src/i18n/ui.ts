/**
 * Interface strings (navigation fallbacks, accessibility labels, buttons, field labels).
 *
 * Only fixed UI text belongs here. Editorial content — titles, texts, contacts — comes
 * from Sanity and must never be added to this file.
 */
import type { Locale, RouteKey } from './config';

type PublicationType = 'paper' | 'book' | 'chapter' | 'report' | 'popular' | 'proceedings' | 'thesis' | 'other';

interface UiStrings {
  /** Section names; "publications" is now a part of the Divulgazione page. */
  nav: Record<RouteKey | 'publications', string>;
  a11y: {
    skipToContent: string;
    mainNavigation: string;
    footerNavigation: string;
    legalNavigation: string;
    openMenu: string;
    closeMenu: string;
    languageSwitcher: string;
    homeLink: string;
    breadcrumb: string;
    opensInNewTab: string;
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    followTitle: string;
    allRightsReserved: string;
    vat: string;
  };
  common: {
    readMore: string;
    discover: string;
    ongoing: string;
    present: string;
    empty: string;
    backTo: string;
  };
  home: {
    services: string;
    allServices: string;
    selectedProjects: string;
    allProjects: string;
    latestArticles: string;
    allArticles: string;
    selectedPublications: string;
    allPublications: string;
    allOutreach: string;
  };
  about: {
    education: string;
    experience: string;
    skills: string;
    qualifications: string;
  };
  services: {
    relatedProjects: string;
    contactCta: string;
  };
  projects: {
    period: string;
    client: string;
    location: string;
    category: string;
    gallery: string;
    relatedServices: string;
  };
  video: {
    play: string;
    watchOn: string;
  };
  articles: {
    /** Heading of the articles list inside the Divulgazione page. */
    list: string;
    /** Shown in a rubric that has no articles yet. */
    comingSoon: string;
    /** In-page navigation of the Divulgazione page. */
    onThisPage: string;
    publishedOn: string;
    by: string;
    author: string;
    categories: string;
    tags: string;
  };
  publications: {
    types: Record<PublicationType, string>;
    authors: string;
    doi: string;
    link: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    social: string;
    formTitle: string;
    required: string;
    name: string;
    emailField: string;
    subject: string;
    message: string;
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    consentNoLink: string;
    submit: string;
    honeypot: string;
    thanksTitle: string;
    thanksText: string;
    backHome: string;
  };
  notFound: {
    title: string;
    text: string;
    backHome: string;
  };
}

export const ui: Record<Locale, UiStrings> = {
  it: {
    nav: {
      home: 'Home',
      about: 'Chi sono',
      services: 'Servizi',
      projects: 'Progetti',
      publications: 'Pubblicazioni',
      articles: 'Divulgazione',
      contact: 'Contatti',
    },
    a11y: {
      skipToContent: 'Vai al contenuto',
      mainNavigation: 'Navigazione principale',
      footerNavigation: 'Navigazione a piè di pagina',
      legalNavigation: 'Note legali',
      openMenu: 'Apri il menu',
      closeMenu: 'Chiudi il menu',
      languageSwitcher: 'Lingua',
      homeLink: 'Torna alla home',
      breadcrumb: 'Percorso di navigazione',
      opensInNewTab: '(si apre in una nuova scheda)',
    },
    footer: {
      navigationTitle: 'Sezioni',
      contactTitle: 'Contatti',
      followTitle: 'Seguimi',
      allRightsReserved: 'Tutti i diritti riservati.',
      vat: 'P. IVA',
    },
    common: {
      readMore: 'Leggi di più',
      discover: 'Scopri',
      ongoing: 'in corso',
      present: 'oggi',
      empty: 'Nessun contenuto pubblicato per ora.',
      backTo: 'Torna a',
    },
    home: {
      services: 'Servizi',
      allServices: 'Tutti i servizi',
      selectedProjects: 'Progetti in evidenza',
      allProjects: 'Tutti i progetti',
      latestArticles: 'Ultimi articoli',
      allArticles: 'Tutti gli articoli',
      selectedPublications: 'Pubblicazioni',
      allPublications: 'Tutte le pubblicazioni',
      allOutreach: 'Tutta la divulgazione',
    },
    about: {
      education: 'Formazione',
      experience: 'Esperienza',
      skills: 'Competenze',
      qualifications: 'Certificazioni e riconoscimenti',
    },
    services: {
      relatedProjects: 'Progetti collegati',
      contactCta: 'Richiedi informazioni',
    },
    projects: {
      period: 'Periodo',
      client: 'Progetto di',
      location: 'Luogo',
      category: 'Categoria',
      gallery: 'Galleria',
      relatedServices: 'Servizi collegati',
    },
    video: {
      play: 'Riproduci il video',
      watchOn: 'Guarda il video su',
    },
    articles: {
      list: 'Articoli',
      comingSoon: 'Nuovi articoli in arrivo.',
      onThisPage: 'In questa pagina',
      publishedOn: 'Pubblicato il',
      by: 'di',
      author: 'Autore',
      categories: 'Categorie',
      tags: 'Tag',
    },
    publications: {
      types: {
        paper: 'Articolo scientifico',
        book: 'Libro',
        chapter: 'Capitolo di libro',
        report: 'Report tecnico',
        popular: 'Articolo divulgativo',
        proceedings: 'Atti di convegno',
        thesis: 'Tesi di laurea',
        other: 'Altro',
      },
      authors: 'Autori',
      doi: 'DOI',
      link: 'Leggi la pubblicazione',
    },
    contact: {
      email: 'Email',
      phone: 'Telefono',
      address: 'Dove',
      social: 'Social',
      formTitle: 'Scrivimi',
      required: 'Tutti i campi sono obbligatori.',
      name: 'Nome e cognome',
      emailField: 'Email',
      subject: 'Oggetto',
      message: 'Messaggio',
      consentBefore: 'Ho letto la ',
      consentLink: 'privacy policy',
      consentAfter: ' e acconsento al trattamento dei miei dati per ricevere una risposta.',
      consentNoLink: 'Acconsento al trattamento dei miei dati per ricevere una risposta.',
      submit: 'Invia il messaggio',
      honeypot: 'Non compilare questo campo',
      thanksTitle: 'Messaggio inviato',
      thanksText: 'Grazie per avermi scritto: ti risponderò al più presto.',
      backHome: 'Torna alla home',
    },
    notFound: {
      title: 'Pagina non trovata',
      text: 'La pagina che cerchi non esiste o è stata spostata.',
      backHome: 'Torna alla home',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      publications: 'Publications',
      articles: 'Outreach',
      contact: 'Contact',
    },
    a11y: {
      skipToContent: 'Skip to content',
      mainNavigation: 'Main navigation',
      footerNavigation: 'Footer navigation',
      legalNavigation: 'Legal',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageSwitcher: 'Language',
      homeLink: 'Back to home page',
      breadcrumb: 'Breadcrumb',
      opensInNewTab: '(opens in a new tab)',
    },
    footer: {
      navigationTitle: 'Sections',
      contactTitle: 'Contact',
      followTitle: 'Follow',
      allRightsReserved: 'All rights reserved.',
      vat: 'VAT',
    },
    common: {
      readMore: 'Read more',
      discover: 'Discover',
      ongoing: 'ongoing',
      present: 'present',
      empty: 'Nothing published yet.',
      backTo: 'Back to',
    },
    home: {
      services: 'Services',
      allServices: 'All services',
      selectedProjects: 'Selected projects',
      allProjects: 'All projects',
      latestArticles: 'Latest articles',
      allArticles: 'All articles',
      selectedPublications: 'Publications',
      allPublications: 'All publications',
      allOutreach: 'All outreach',
    },
    about: {
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      qualifications: 'Certifications and awards',
    },
    services: {
      relatedProjects: 'Related projects',
      contactCta: 'Get in touch',
    },
    projects: {
      period: 'Period',
      client: 'A project by',
      location: 'Location',
      category: 'Category',
      gallery: 'Gallery',
      relatedServices: 'Related services',
    },
    video: {
      play: 'Play video',
      watchOn: 'Watch the video on',
    },
    articles: {
      list: 'Articles',
      comingSoon: 'New articles coming soon.',
      onThisPage: 'On this page',
      publishedOn: 'Published on',
      by: 'by',
      author: 'Author',
      categories: 'Categories',
      tags: 'Tags',
    },
    publications: {
      types: {
        paper: 'Scientific paper',
        book: 'Book',
        chapter: 'Book chapter',
        report: 'Technical report',
        popular: 'Popular article',
        proceedings: 'Conference proceedings',
        thesis: 'Degree thesis',
        other: 'Other',
      },
      authors: 'Authors',
      doi: 'DOI',
      link: 'Read the publication',
    },
    contact: {
      email: 'Email',
      phone: 'Phone',
      address: 'Where',
      social: 'Social',
      formTitle: 'Write to me',
      required: 'All fields are required.',
      name: 'Full name',
      emailField: 'Email',
      subject: 'Subject',
      message: 'Message',
      consentBefore: 'I have read the ',
      consentLink: 'privacy policy',
      consentAfter: ' and agree to the processing of my data in order to receive a reply.',
      consentNoLink: 'I agree to the processing of my data in order to receive a reply.',
      submit: 'Send message',
      honeypot: 'Do not fill in this field',
      thanksTitle: 'Message sent',
      thanksText: 'Thank you for getting in touch: I will reply as soon as possible.',
      backHome: 'Back to home page',
    },
    notFound: {
      title: 'Page not found',
      text: 'The page you are looking for does not exist or has been moved.',
      backHome: 'Back to home page',
    },
  },
};

export function t(locale: Locale): UiStrings {
  return ui[locale];
}
