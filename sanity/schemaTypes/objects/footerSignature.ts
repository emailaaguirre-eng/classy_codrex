import { defineField, defineType } from "sanity";

export const footerSignature = defineType({
  name: "footerSignature",
  title: "Footer signature",
  type: "object",
  fields: [
    defineField({
      name: "inscription",
      title: "Inscription line",
      type: "string",
      description: "Feels engraved, not corporate",
    }),
    defineField({
      name: "sealPhrase",
      title: "Seal phrase",
      type: "string",
      description: "Secondary line under the mark",
    }),
    defineField({
      name: "poweredPrefix",
      title: 'Prefix before mark (e.g. "Powered by")',
      type: "string",
      initialValue: "Powered by",
    }),
    defineField({
      name: "brandName",
      title: "Brand name in seal",
      type: "string",
      initialValue: "CoDre-X",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "glyphLabel",
      title: "Glyph accessibility label",
      type: "string",
      description: "For screen readers, e.g. CoDre-X monogram",
      initialValue: "CoDre-X monogram",
    }),
    defineField({
      name: "monogramImage",
      title: "Monogram image (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", type: "string", title: "Alt text" }),
      ],
    }),
  ],
});
