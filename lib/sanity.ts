
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    "Faltan NEXT_PUBLIC_SANITY_PROJECT_ID o NEXT_PUBLIC_SANITY_DATASET en .env.local"
  );
}

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  useCdn: false,
});

export type SanityCategory = {
  id: string;
  title: string;
  slug: string;
  order: number;
};

export type SanityProject = {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  year: number | null;
  cover: string;
  gallery: string[];
  accent: string;
  description: string;
  detail: string;
  tags: string[];
  featured: boolean;
};

export type SanitySiteSettings = {
  email: string | null;
  socialLinks: {
    name: string;
    url: string;
    active: boolean;
  }[];
};
