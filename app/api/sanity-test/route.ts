
import { sanityClient } from "@/lib/sanity";
import { NextResponse } from "next/server";

const query = `*[
  _type == "project" &&
  !(_id in path("drafts.**"))
] | order(order asc) {
  _id,
  title,
  "slug": slug.current,
  category,
  year,
  shortDescription,
  "coverUrl": cover.asset->url,
  "galleryUrls": gallery[].asset->url,
  featured,
  order
}`;

export async function GET() {
  try {
    const projects = await sanityClient.fetch(query);

    return NextResponse.json({
      success: true,
      total: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Error consultando Sanity:", error);

    return NextResponse.json(
      {
        success: false,
        message: "No se pudieron recuperar los proyectos de Sanity.",
      },
      { status: 500 }
    );
  }
}
