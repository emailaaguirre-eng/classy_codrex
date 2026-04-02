import { defineField, defineType } from "sanity";

export const capabilityGroup = defineType({
  name: "capabilityGroup",
  title: "Capability cluster",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Cluster title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "signals",
      title: "Signals / facets",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.min(1),
    }),
  ],
});
