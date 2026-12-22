
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { projectSchema } from "./sanity/schemas/project";
import { projectCategorySchema } from "./sanity/schemas/projectCategory";
import { siteSettingsSchema } from "./sanity/schemas/siteSettings";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "replace-with-project-id";

const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "flug-studio",
  title: "FLUG | Administración",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
  types: [
    projectSchema,
    projectCategorySchema,
    siteSettingsSchema,
  ],
},
});
