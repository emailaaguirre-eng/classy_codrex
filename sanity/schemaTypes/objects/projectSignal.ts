import { defineField, defineType } from "sanity";

export const projectSignal = defineType({
  name: "projectSignal",
  title: "Work signal",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "descriptor",
      title: "Descriptor",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "category",
      title: "Category tag",
      type: "string",
      description: "Short label, e.g. Surface, System, Portal",
    }),
    defineField({
      name: "image",
      title: "Image (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alt text",
          validation: (Rule) =>
            Rule.custom((alt, ctx) => {
              const parent = ctx.parent as { asset?: unknown };
              if (parent?.asset && !alt) return "Alt required with image";
              return true;
            }),
        }),
      ],
    }),
  ],
});
