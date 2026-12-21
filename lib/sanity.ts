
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
  useCdn: true,
});

export type SanityProject = {
  id: string;
  title: string;
  category: string;
  year: number | null;
  cover: string;
  gallery: string[];
  accent: string;
  description: string;
  detail: string;
  tags: string[];
  featured: boolean;
};
