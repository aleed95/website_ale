/**
 * GROQ queries used by the website.
 *
 * Every query is wrapped in `defineQuery` so Sanity TypeGen can generate its result type
 * (see sanity.types.ts — run `npm run typegen` after editing this file or a schema).
 * Queries take `$language` ("it" | "en") wherever content is language-specific.
 */
import { defineQuery } from 'groq';

// ─── Reusable projections ────────────────────────────────────────────────────

/** Image with alt text, crop/hotspot and the metadata needed for responsive markup. */
const imageFields = /* groq */ `
  alt,
  caption,
  credit,
  crop,
  hotspot,
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } }
`;

/** Video: YouTube/Vimeo link or uploaded file (with its CDN URL and type). */
const videoFields = /* groq */ `
  source,
  url,
  title,
  caption,
  "file": file.asset->{ url, mimeType },
  poster { ${imageFields} }
`;

/** Rich text: dereference images and videos inside Portable Text. */
const richTextFields = /* groq */ `
  ...,
  _type == "accessibleImage" => { _type, _key, ${imageFields} },
  _type == "video" => { _type, _key, ${videoFields} }
`;

const seoFields = /* groq */ `
  seo {
    title,
    description,
    noIndex,
    image { asset->{ _id, url, metadata { dimensions { width, height } } } }
  }
`;

/** Slugs of all language versions of a translated document. */
const translationFields = /* groq */ `
  "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
    "language": value->language,
    "slug": value->slug.current
  }
`;

const categoryFields = /* groq */ `
  _id,
  "title": select($language == "en" => title.en, title.it),
  "slug": slug.current
`;

const navLinkFields = /* groq */ `
  _key,
  "label": select($language == "en" => label.en, label.it),
  linkType,
  internalPage,
  url,
  "pageSlug": select(
    page->language == $language => page->slug.current,
    *[_type == "translation.metadata" && references(^.page._ref)][0]
      .translations[language == $language][0].value->slug.current
  )
`;

const serviceCardFields = /* groq */ `
  _id,
  title,
  audience,
  "slug": slug.current,
  summary,
  image { ${imageFields} }
`;

const projectCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  summary,
  startDate,
  endDate,
  client,
  location,
  coverImage { ${imageFields} },
  "category": category->{ ${categoryFields} }
`;

const rubricFields = /* groq */ `
  _id,
  "title": select($language == "en" => title.en, title.it),
  "slug": slug.current
`;

const articleCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  "rubric": rubric->{ ${rubricFields} },
  excerpt,
  publishedAt,
  coverImage { ${imageFields} },
  "categories": categories[]->{ ${categoryFields} },
  tags
`;

const publicationFields = /* groq */ `
  _id,
  title,
  publicationType,
  authors,
  publishedAt,
  publisher,
  citationDetails,
  doi,
  url,
  "description": select($language == "en" => description.en, description.it),
  coverImage { ${imageFields} }
`;

const sectionIntroFields = /* groq */ `{ title, intro, ${seoFields} }`;

// ─── Global ──────────────────────────────────────────────────────────────────

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteName,
    "tagline": select($language == "en" => tagline.en, tagline.it),
    email,
    phone,
    "address": select($language == "en" => address.en, address.it),
    vatNumber,
    "privacyPageSlug": select(
      privacyPage->language == $language => privacyPage->slug.current,
      *[_type == "translation.metadata" && references(^.privacyPage._ref)][0]
        .translations[language == $language][0].value->slug.current
    ),
    socialLinks[]{ _key, platform, label, url },
    "defaultSeoDescription": select($language == "en" => defaultSeoDescription.en, defaultSeoDescription.it),
    defaultShareImage { asset->{ _id, url, metadata { dimensions { width, height } } } }
  }
`);

export const NAVIGATION_QUERY = defineQuery(`
  *[_type == "navigation" && _id == "navigation"][0]{
    mainMenu[]{ ${navLinkFields} },
    "footerSummary": select($language == "en" => footerSummary.en, footerSummary.it),
    "copyrightNote": select($language == "en" => copyrightNote.en, copyrightNote.it),
    footerLinks[]{ ${navLinkFields} }
  }
`);

export const SECTION_PAGES_QUERY = defineQuery(`
  *[_type == "sectionPages" && _id == "sectionPages-" + $language][0]{
    services ${sectionIntroFields},
    projects ${sectionIntroFields},
    publications ${sectionIntroFields},
    articles ${sectionIntroFields},
    contact ${sectionIntroFields},
    contactForm { formTitle, thanksTitle, thanksText }
  }
`);

// ─── Home ────────────────────────────────────────────────────────────────────

export const HOME_QUERY = defineQuery(`{
  "page": *[_type == "homePage" && _id == "homePage-" + $language][0]{
    heroImage { ${imageFields} },
    heroEyebrow,
    heroTitle,
    heroText,
    introTitle,
    introText,
    pillarsTitle,
    pillars[]{ _key, title, text },
    bandImage { ${imageFields} },
    numbers[]{ _key, value, label },
    manifesto { quote, attribution },
    servicesTitle,
    projectsTitle,
    articlesTitle,
    ctaTitle,
    ctaText,
    ctaLabel,
    ${seoFields}
  },
  "hasServices": count(*[_type == "service" && language == $language && defined(slug.current)]) > 0
}`);

/** Home "services" island: the services overview. */
export const HOME_SERVICES_QUERY = defineQuery(`
  *[_type == "service" && language == $language && defined(slug.current)]
    | order(order asc, title asc){ ${serviceCardFields} }
`);

// ─── About ───────────────────────────────────────────────────────────────────

export const BIOGRAPHY_QUERY = defineQuery(`
  *[_type == "biography" && _id == "biography-" + $language][0]{
    title,
    introduction,
    profileImage { ${imageFields} },
    body[]{ ${richTextFields} },
    education[]{ _key, title, organization, location, startYear, endYear, description },
    experience[]{ _key, title, organization, location, startYear, endYear, description },
    skills[]{ _key, title, items },
    qualifications[]{ _key, title, issuer, year, url },
    ${seoFields}
  }
`);

// ─── Services ────────────────────────────────────────────────────────────────

export const SERVICES_QUERY = defineQuery(`
  *[_type == "service" && language == $language && defined(slug.current)] | order(order asc, title asc){
    ${serviceCardFields},
    description[]{ ${richTextFields} },
    "relatedProjects": *[_type == "project" && language == $language && defined(slug.current) && references(^._id)]
      | order(startDate desc){ _id, title, "slug": slug.current }
  }
`);

// ─── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && language == $language && defined(slug.current)] | order(startDate desc){
    ${projectCardFields}
  }
`);

/** Full projects of one language, used by getStaticPaths (one request for all pages). */
const projectPageFields = /* groq */ `
    ${projectCardFields},
    body[]{ ${richTextFields} },
    gallery[]{
      _key,
      _type,
      _type == "accessibleImage" => { ${imageFields} },
      _type == "video" => { ${videoFields} }
    },
    client,
    location,
    "relatedServices": relatedServices[]->{ _id, title, "slug": slug.current },
    ${seoFields},
    ${translationFields}
`;

export const PROJECT_PAGES_QUERY = defineQuery(`
  *[_type == "project" && language == $language && defined(slug.current)]{ ${projectPageFields} }
`);

/** One project, for the on-demand project page (new projects appear without a deploy). */
export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && language == $language && slug.current == $slug][0]{ ${projectPageFields} }
`);

/** Home "projects" island: the projects picked in the Home document, else the latest three. */
export const HOME_PROJECTS_QUERY = defineQuery(`{
  "title": *[_type == "homePage" && _id == "homePage-" + $language][0].projectsTitle,
  "featured": *[_type == "homePage" && _id == "homePage-" + $language][0].featuredProjects[]->{ ${projectCardFields} },
  "latest": *[_type == "project" && language == $language && defined(slug.current)]
    | order(startDate desc)[0...3]{ ${projectCardFields} }
}`);

// ─── Articles ────────────────────────────────────────────────────────────────

export const ARTICLES_QUERY = defineQuery(`
  *[_type == "article" && language == $language && defined(slug.current)] | order(publishedAt desc){
    ${articleCardFields}
  }
`);

const articlePageFields = /* groq */ `
  ${articleCardFields},
  body[]{ ${richTextFields} },
  "author": author->{
    name,
    image { ${imageFields} },
    "bio": select($language == "en" => bio.en, bio.it)
  },
  ${seoFields},
  ${translationFields}
`;

export const ARTICLE_PAGES_QUERY = defineQuery(`
  *[_type == "article" && language == $language && defined(slug.current)]{ ${articlePageFields} }
`);

/** One article, for the on-demand article page (new articles appear without a deploy). */
export const ARTICLE_QUERY = defineQuery(`
  *[_type == "article" && language == $language && slug.current == $slug][0]{ ${articlePageFields} }
`);

/** Home "Divulgazione" island: latest articles and featured (else latest) publications. */
export const HOME_OUTREACH_QUERY = defineQuery(`{
  "articles": *[_type == "article" && language == $language && defined(slug.current)]
    | order(publishedAt desc)[0...3]{ ${articleCardFields} },
  "featuredPublications": *[_type == "homePage" && _id == "homePage-" + $language][0].featuredPublications[]->{ ${publicationFields} },
  "latestPublications": *[_type == "publication"] | order(publishedAt desc)[0...3]{ ${publicationFields} }
}`);

/** Every published article and project URL, for the dynamic sitemap. */
export const CONTENT_URLS_QUERY = defineQuery(`
  *[_type in ["article", "project"] && defined(slug.current) && defined(language)] | order(_updatedAt desc){
    _type,
    language,
    "slug": slug.current,
    "updatedAt": _updatedAt
  }
`);

/** Rubrics of the Divulgazione page, in display order. */
export const RUBRICS_QUERY = defineQuery(`
  *[_type == "rubric" && defined(slug.current)] | order(order asc){
    ${rubricFields},
    "intro": select($language == "en" => intro.en, intro.it)
  }
`);

// ─── Publications ────────────────────────────────────────────────────────────

export const PUBLICATIONS_QUERY = defineQuery(`
  *[_type == "publication"] | order(publishedAt desc){ ${publicationFields} }
`);

// ─── Generic pages (privacy policy…) ─────────────────────────────────────────

export const PAGE_PAGES_QUERY = defineQuery(`
  *[_type == "page" && language == $language && defined(slug.current)]{
    _id,
    title,
    "slug": slug.current,
    body[]{ ${richTextFields} },
    ${seoFields},
    ${translationFields}
  }
`);
