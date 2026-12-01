import { BookIcon } from '@sanity/icons/Book';
import { defineField, defineType } from 'sanity';
import { emphasisHint } from '../../lib/text';

/**
 * A column of the Divulgazione page ("Sostenibilità in corso", "Natura in racconto",
 * "Scienza in chiaro"). Every article belongs to one; names and intros in both languages.
 */
export const rubric = defineType({
  name: 'rubric',
  title: 'Rubrica',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Nome',
      type: 'localeString',
      description: emphasisHint,
      validation: (rule) =>
        rule.custom((value: { it?: string; en?: string } | undefined) =>
          value?.it && value?.en ? true : 'Inserisci il nome in entrambe le lingue.',
        ),
    }),
    defineField({
      name: 'slug',
      title: 'Identificativo',
      type: 'slug',
      description: 'Usato nell’indirizzo della sezione, es. …/divulgazione/#natura-in-racconto. Premi "Generate".',
      options: { source: 'title.it', maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introduzione',
      type: 'localeText',
      description: 'Facoltativa. Una o due frasi sotto il nome della rubrica, nella pagina Divulgazione.',
    }),
    defineField({
      name: 'order',
      title: 'Ordine',
      type: 'number',
      description: 'I numeri più bassi appaiono per primi.',
      initialValue: 10,
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [{ title: 'Ordine', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { it: 'title.it', en: 'title.en' },
    prepare: ({ it, en }) => ({ title: String(it ?? en ?? 'Senza nome').replace(/\*/g, ''), subtitle: en }),
  },
});
