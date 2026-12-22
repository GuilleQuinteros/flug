
import { defineField, defineType } from "sanity";

export const projectCategorySchema = defineType({
  name: "projectCategory",
  title: "Categoría de proyecto",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Nombre de la categoría",
      type: "string",
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "slug",
      title: "Identificador URL",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "active",
      title: "Categoría activa",
      description: "Las categorías inactivas no aparecerán en los filtros del portfolio.",
      type: "boolean",
      initialValue: true
    }),
    defineField({
      name: "order",
      title: "Orden",
      description: "Número menor: aparece primero en los filtros.",
      type: "number",
      initialValue: 10
    })
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "slug.current"
    }
  }
});
