
import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Proyecto",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Nombre del proyecto",
      type: "string",
      validation: (Rule) => Rule.required()
    }),

    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),

    defineField({
      name: "category",
      title: "Categoría",
      type: "string",
      options: {
        list: [
          { title: "Identidad visual", value: "Identidad visual" },
          { title: "Diseño gráfico", value: "Diseño gráfico" },
          { title: "Diseño digital", value: "Diseño digital" },
          { title: "Packaging", value: "Packaging" },
          { title: "Editorial", value: "Editorial" },
          { title: "Campaña", value: "Campaña" }
        ]
      },
      validation: (Rule) => Rule.required()
    }),

    defineField({
      name: "year",
      title: "Año",
      type: "number",
      validation: (Rule) => Rule.integer().min(2000).max(2100)
    }),

    defineField({
      name: "shortDescription",
      title: "Descripción breve",
      type: "text",
      rows: 3
    }),

    defineField({
      name: "cover",
      title: "Imagen de portada",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required()
    }),

    defineField({
      name: "gallery",
      title: "Galería del proyecto",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }]
    }),

    defineField({
      name: "accent",
      title: "Color de acento",
      type: "string",
      description: "Código hexadecimal. Ejemplo: #b9a56c"
    }),

    defineField({
      name: "detail",
      title: "Descripción detallada",
      type: "text",
      rows: 5
    }),

    defineField({
      name: "tags",
      title: "Etiquetas",
      type: "array",
      of: [{ type: "string" }]
    }),

    defineField({
      name: "featured",
      title: "Destacar en portada",
      type: "boolean",
      initialValue: false
    }),

    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      initialValue: 10
    })
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "cover"
    }
  }
});
