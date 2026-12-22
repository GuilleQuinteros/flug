
import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Proyecto",
  type: "document",

  fieldsets: [
    { name: "general", title: "Información general", options: { collapsible: true, collapsed: false } },
    { name: "content", title: "Contenido", options: { collapsible: true, collapsed: false } },
    { name: "images", title: "Imágenes", options: { collapsible: true, collapsed: false } },
    { name: "publication", title: "Publicación", options: { collapsible: true, collapsed: false } },
  ],

  fields: [
    defineField({
      name: "title",
      title: "Nombre del proyecto",
      type: "string",
      fieldset: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Identificador URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      fieldset: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Categoría anterior",
      description: "Campo temporal de compatibilidad. La categoría actual se asigna mediante la referencia inferior.",
      type: "string",
      options: {
        list: [
          { title: "Identidad visual", value: "Identidad visual" },
          { title: "Diseño gráfico", value: "Diseño gráfico" },
          { title: "Diseño digital", value: "Diseño digital" },
          { title: "Packaging", value: "Packaging" },
          { title: "Editorial", value: "Editorial" },
          { title: "Campaña", value: "Campaña" },
        ],
      },
      fieldset: "general",
    }),

    defineField({
      name: "categoryRef",
      title: "Categoría",
      type: "reference",
      to: [{ type: "projectCategory" }],
      fieldset: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "year",
      title: "Año",
      type: "number",
      fieldset: "general",
    }),

    defineField({
      name: "shortDescription",
      title: "Descripción breve",
      type: "text",
      rows: 3,
      fieldset: "content",
    }),

    defineField({
      name: "detail",
      title: "Descripción detallada",
      type: "text",
      rows: 6,
      fieldset: "content",
    }),

    defineField({
      name: "cover",
      title: "Imagen principal",
      type: "image",
      options: { hotspot: true },
      fieldset: "images",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "gallery",
      title: "Galería de imágenes",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      fieldset: "images",
    }),

    defineField({
      name: "visibleInPortfolio",
      title: "Visible en el portfolio",
      description: "Si se desactiva, el proyecto deja de mostrarse en la web sin eliminarlo de Sanity.",
      type: "boolean",
      initialValue: true,
      fieldset: "publication",
    }),

    defineField({
      name: "featured",
      title: "Proyecto destacado",
      type: "boolean",
      initialValue: false,
      fieldset: "publication",
    }),

    defineField({
      name: "order",
      title: "Orden",
      description: "Número menor: aparece primero.",
      type: "number",
      initialValue: 10,
      fieldset: "publication",
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "cover",
    },
  },
});
