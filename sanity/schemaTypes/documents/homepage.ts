import { defineArrayMember, defineField, defineType } from "sanity";

const homepageSections = [
  defineArrayMember({
    type: "object",
    name: "heroSection",
    title: "Hero",
    fields: [
      defineField({
        name: "hero",
        title: "Hero content",
        type: "hero",
        validation: (Rule) => Rule.required(),
      }),
    ],
    preview: {
      select: { headline: "hero.headline" },
      prepare({ headline }: { headline?: string }) {
        return { title: "Hero", subtitle: headline };
      },
    },
  }),
  defineArrayMember({
    type: "object",
    name: "meaningSection",
    title: "What CoDre-X means",
    fields: [
      defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
      defineField({
        name: "title",
        type: "string",
        title: "Title",
        validation: (Rule) => Rule.required(),
      }),
      defineField({ name: "body", type: "text", title: "Body", rows: 6 }),
      defineField({ name: "quote", type: "quoteBlock", title: "Quote (optional)" }),
    ],
    preview: {
      select: { title: "title" },
      prepare({ title }: { title?: string }) {
        return { title: "Meaning", subtitle: title };
      },
    },
  }),
  defineArrayMember({
    type: "object",
    name: "capabilitiesSection",
    title: "Capabilities constellation",
    fields: [
      defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
      defineField({
        name: "title",
        type: "string",
        title: "Title",
        validation: (Rule) => Rule.required(),
      }),
      defineField({ name: "introduction", type: "text", title: "Introduction", rows: 3 }),
      defineField({
        name: "groups",
        type: "array",
        title: "Clusters",
        of: [{ type: "capabilityGroup" }],
        validation: (Rule) => Rule.min(1),
      }),
    ],
    preview: {
      select: { title: "title" },
      prepare({ title }: { title?: string }) {
        return { title: "Capabilities", subtitle: title };
      },
    },
  }),
  defineArrayMember({
    type: "object",
    name: "signalsSection",
    title: "Selected signals",
    fields: [
      defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
      defineField({
        name: "title",
        type: "string",
        title: "Title",
        validation: (Rule) => Rule.required(),
      }),
      defineField({ name: "introduction", type: "text", title: "Introduction", rows: 3 }),
      defineField({
        name: "signals",
        type: "array",
        title: "Signals",
        of: [{ type: "projectSignal" }],
        validation: (Rule) => Rule.min(1),
      }),
    ],
    preview: {
      select: { title: "title" },
      prepare({ title }: { title?: string }) {
        return { title: "Signals", subtitle: title };
      },
    },
  }),
  defineArrayMember({
    type: "object",
    name: "buildPhilosophySection",
    title: "Build philosophy",
    fields: [
      defineField({
        name: "content",
        title: "Content",
        type: "philosophySection",
        validation: (Rule) => Rule.required(),
      }),
    ],
    preview: {
      select: { title: "content.title" },
      prepare({ title }: { title?: string }) {
        return { title: "Philosophy", subtitle: title };
      },
    },
  }),
  defineArrayMember({
    type: "object",
    name: "experimentsSection",
    title: "Experiments / future signal",
    fields: [
      defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
      defineField({
        name: "title",
        type: "string",
        title: "Title",
        validation: (Rule) => Rule.required(),
      }),
      defineField({ name: "lead", type: "text", title: "Lead", rows: 3 }),
      defineField({
        name: "items",
        title: "Items",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            name: "experimentItem",
            fields: [
              defineField({
                name: "title",
                type: "string",
                title: "Title",
                validation: (Rule) => Rule.required(),
              }),
              defineField({ name: "note", type: "text", title: "Note", rows: 2 }),
            ],
            preview: {
              select: { title: "title" },
              prepare({ title }: { title?: string }) {
                return { title: title || "Item" };
              },
            },
          }),
        ],
      }),
    ],
    preview: {
      select: { title: "title" },
      prepare({ title }: { title?: string }) {
        return { title: "Experiments", subtitle: title };
      },
    },
  }),
];

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Internal title",
      type: "string",
      initialValue: "Homepage",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seo",
      title: "Page SEO",
      type: "seo",
    }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: homepageSections,
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare({ title, slug }: { title?: string; slug?: string }) {
      return { title: title || "Homepage", subtitle: slug ? `/${slug}` : "" };
    },
  },
});
