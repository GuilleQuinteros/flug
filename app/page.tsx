
import FlugHome from "@/components/FlugHome";
import {
  sanityClient,
  type SanityCategory,
  type SanityProject,
  type SanitySiteSettings,
} from "@/lib/sanity";

export const dynamic = "force-dynamic";

const projectsQuery = `*[
  _type == "project" &&
  !(_id in path("drafts.**")) &&
  defined(cover.asset) &&
  defined(categoryRef) &&
  coalesce(visibleInPortfolio, true) == true
] | order(order asc, _createdAt desc) {
  "id": _id,
  title,
  "category": categoryRef->title,
  "categoryId": categoryRef->_id,
  year,
  "cover": cover.asset->url,
  "gallery": coalesce(gallery[].asset->url, []),
  "accent": coalesce(accent, "#ff6500"),
  "description": coalesce(shortDescription, ""),
  "detail": coalesce(detail, ""),
  "tags": coalesce(tags, []),
  "featured": coalesce(featured, false)
}`;

const categoriesQuery = `*[
  _type == "projectCategory" &&
  !(_id in path("drafts.**")) &&
  coalesce(active, true) == true
] | order(order asc, title asc) {
  "id": _id,
  title,
  "slug": slug.current,
  "order": coalesce(order, 10)
}`;

const settingsQuery = `*[
  _type == "siteSettings" &&
  !(_id in path("drafts.**"))
][0] {
  "email": coalesce(email, ""),
  "socialLinks": coalesce(
    socialLinks[]{
      name,
      url,
      "active": coalesce(active, true)
    },
    []
  )
}`;

export default async function Home() {
  const [projects, categories, settings] = await Promise.all([
    sanityClient.fetch<SanityProject[]>(projectsQuery),
    sanityClient.fetch<SanityCategory[]>(categoriesQuery),
    sanityClient.fetch<SanitySiteSettings | null>(settingsQuery),
  ]);

  return (
    <FlugHome
      projects={projects}
      categories={categories}
      settings={settings}
    />
  );
}
