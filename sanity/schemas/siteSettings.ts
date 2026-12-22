
import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Contacto y redes sociales",
  type: "document",

  fields: [
    defineField({
      name: "email",
      title: "Correo de contacto",
      description: "Correo que se utilizará en los enlaces de contacto del portfolio.",
      type: "string",
      validation: (Rule) =>
        Rule.email().error("Ingresá una dirección de correo válida."),
    }),

    defineField({
      name: "socialLinks",
      title: "Redes sociales",
      description: "Administrá los perfiles sociales que se mostrarán en el portfolio.",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          title: "Red social",

          fields: [
            defineField({
              name: "name",
              title: "Nombre de la red",
              description: "Ejemplo: Instagram, Behance, LinkedIn.",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "url",
              title: "Enlace del perfil",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "active",
              title: "Mostrar en el portfolio",
              type: "boolean",
              initialValue: true,
            }),
          ],

          preview: {
            select: {
              title: "name",
              subtitle: "url",
            },
          },
        },
      ],
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Contacto y redes sociales",
        subtitle: "Configuración general del portfolio",
      };
    },
  },
});
