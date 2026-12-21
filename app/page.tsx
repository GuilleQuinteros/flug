
import FlugHome from "@/components/FlugHome";
import { sanityClient, type SanityProject } from "@/lib/sanity";

const projectsQuery = `*[
  _type == "project" &&
  !(_id in path("drafts.**")) &&
  defined(cover.asset)
] | order(order asc, _createdAt desc) {
  "id": _id,
  title,
  category,
  year,
  "cover": cover.asset->url,
  "gallery": coalesce(gallery[].asset->url, []),
  "accent": coalesce(accent, "#ff6500"),
  "description": coalesce(shortDescription, ""),
  "detail": coalesce(detail, ""),
  "tags": coalesce(tags, []),
  "featured": coalesce(featured, false)
}`;

export default async function Home() {
  const projects = await sanityClient.fetch<SanityProject[]>(
    projectsQuery
  );

  return <FlugHome projects={projects} />;
}
