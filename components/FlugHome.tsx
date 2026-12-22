
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type {
  SanityCategory,
  SanityProject,
  SanitySiteSettings,
} from "@/lib/sanity";

type Project = SanityProject;

type ModalState =
  | { type: "project"; project: Project }
  | { type: "about" }
  | { type: "contact" }
  | null;

export default function FlugHome({
  projects,
  categories,
  settings,
}: {
  projects: Project[];
  categories: SanityCategory[];
  settings: SanitySiteSettings | null;
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [modal, setModal] = useState<ModalState>(null);

  const availableCategories = useMemo(
    () =>
      categories.filter((category) =>
        projects.some((project) => project.categoryId === category.id)
      ),
    [categories, projects]
  );

  const visibleProjects = useMemo(() => {
    const filteredProjects =
      activeCategory === "all"
        ? projects
        : projects.filter(
            (project) => project.categoryId === activeCategory
          );

    return [...filteredProjects].sort(
      (a, b) => Number(b.featured) - Number(a.featured)
    );
  }, [activeCategory, projects]);

  const activeSocialLinks = useMemo(
    () =>
      (settings?.socialLinks ?? []).filter(
        (social) => social.active && social.url
      ),
    [settings]
  );

  useEffect(() => {
    if (!modal) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modal]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="FLUG, inicio">
          <Image
            src="/images/flug-logo.webp"
            alt="FLUG"
            width={112}
            height={75}
            priority
          />
        </a>

        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#trabajos">Trabajos</a>
          <button onClick={() => setModal({ type: "about" })}>
            Sobre FLUG
          </button>
          <button onClick={() => setModal({ type: "contact" })}>
            Contacto
          </button>
        </nav>

        <button
          className="availability"
          onClick={() => setModal({ type: "contact" })}
        >
          <span className="availability-dot" />
          Disponible para proyectos
        </button>

        <button
          className="mobile-contact"
          onClick={() => setModal({ type: "contact" })}
        >
          Hablemos <span>↗</span>
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grain" />

        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Diseño independiente · Dirección creativa
          </p>

          <h1>
            Ideas que
            <br />
            toman <span>forma.</span>
          </h1>

          <p className="hero-description">
            Diseño gráfico, identidad visual
            <br className="desktop-break" /> y comunicación digital.
          </p>

          <a className="text-link hero-link" href="#trabajos">
            Explorar proyectos <span>⟶</span>
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-gradient-shape">f</div>
          <div className="hero-side-note">
            <span>DISEÑO CON INTENCIÓN</span>
            <i />
          </div>
          <div className="hero-index">FLUG® — 2026</div>
        </div>

        <div className="hero-bottom">
          <span>ESTUDIO CREATIVO INDEPENDIENTE</span>
          <span>FORMOSA · ARGENTINA</span>
        </div>
      </section>

      <section className="work-section" id="trabajos">
        <div className="section-intro">
          <div>
            <p className="eyebrow dark-eyebrow">
              <span /> PORTFOLIO SELECCIONADO
            </p>
            <h2>
              Ideas que
              <br />
              se vuelven <em>visibles.</em>
            </h2>
          </div>

          <p className="section-description">
            Una selección de proyectos de identidad, diseño gráfico y
            comunicación digital. Cada trabajo, una oportunidad para encontrar
            una forma propia de contar.
          </p>
        </div>

        <div className="filter-row" aria-label="Filtrar proyectos">
          <span>Explorar por disciplina</span>

          <div className="filters">
            <button
              className={
                activeCategory === "all" ? "filter active" : "filter"
              }
              onClick={() => setActiveCategory("all")}
            >
              Todos
            </button>

            {availableCategories.map((category) => (
              <button
                key={category.id}
                className={
                  activeCategory === category.id
                    ? "filter active"
                    : "filter"
                }
                onClick={() => setActiveCategory(category.id)}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <button
              className={`project-card ${
                project.featured ? "project-card-featured" : ""
              }`}
              key={project.id}
              onClick={() => setModal({ type: "project", project })}
              aria-label={`Ver proyecto ${project.title}`}
            >
              <div className="project-image-wrap">
                <Image
                  src={project.cover}
                  alt={`Imagen del proyecto ${project.title}`}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="project-image"
                />

                <span className="project-open">
                  Ver proyecto <b>↗</b>
                </span>

                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>{project.year ?? ""}</span>
              </div>
            </button>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="sample-note">
            Todavía no hay proyectos publicados en esta categoría.
          </p>
        )}
      </section>

      <section className="manifesto">
        <div className="manifesto-mark">
          F<span>.</span>
        </div>
        <p className="eyebrow">
          <span /> UNA MIRADA, MUCHAS FORMAS
        </p>
        <h2>
          Diseñar es encontrar
          <br />
          la forma de <em>decirlo.</em>
        </h2>
        <button
          className="text-link light-link"
          onClick={() => setModal({ type: "about" })}
        >
          Conocer FLUG <span>⟶</span>
        </button>
      </section>

      <footer className="site-footer">
        <a className="footer-logo" href="#inicio">
          <Image
            src="/images/flug-logo.webp"
            alt="FLUG"
            width={76}
            height={51}
          />
        </a>

        <p>FLUG — Diseño con intención.</p>

        <div className="footer-links">
          {activeSocialLinks.map((social, index) => (
            <a
              key={`${social.name}-${index}`}
              href={social.url}
              target="_blank"
              rel="noreferrer"
            >
              {social.name} ↗
            </a>
          ))}

          <button onClick={() => setModal({ type: "contact" })}>
            Contacto ↗
          </button>
        </div>

        <span className="copyright">
          © {new Date().getFullYear()} FLUG
        </span>
      </footer>

      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModal(null);
          }}
        >
          <section
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Información FLUG"
          >
            <button
              className="modal-close"
              onClick={() => setModal(null)}
              aria-label="Cerrar ventana"
            >
              ×
            </button>

            {modal.type === "project" && (
              <ProjectModal project={modal.project} />
            )}
            {modal.type === "about" && <AboutModal />}
            {modal.type === "contact" && (
              <ContactModal email={settings?.email ?? ""} />
            )}
          </section>
        </div>
      )}
    </main>
  );
}

function ProjectModal({ project }: { project: Project }) {
  return (
    <div className="project-modal-content">
      <div className="modal-kicker">
        PROYECTO / {project.year ?? ""}
      </div>

      <div className="modal-project-image">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="90vw"
        />
      </div>

      <div className="modal-project-heading">
        <div>
          <p className="modal-kicker">{project.category}</p>
          <h2>{project.title}</h2>
        </div>
        <span
          className="modal-accent"
          style={{ background: project.accent }}
        />
      </div>

      {project.description && (
        <p className="modal-description">{project.description}</p>
      )}

      {project.detail && (
        <p className="modal-detail">{project.detail}</p>
      )}

      {project.tags.length > 0 && (
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      {project.gallery.length > 0 && (
        <div className="project-gallery">
          <p className="modal-kicker">GALERÍA DEL PROYECTO</p>

          <div className="project-gallery-grid">
            {project.gallery.map((imageUrl, index) => (
              <div className="project-gallery-item" key={imageUrl}>
                <Image
                  src={imageUrl}
                  alt={`${project.title} - imagen ${index + 1}`}
                  fill
                  sizes="(max-width: 600px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AboutModal() {
  return (
    <div className="text-modal-content">
      <p className="modal-kicker">SOBRE FLUG</p>
      <h2>
        Una mirada
        <br />
        propia. <em>Múltiples formas.</em>
      </h2>
      <p>
        FLUG es la marca personal de Rodrigo y su espacio de exploración
        creativa. Un estudio independiente donde las ideas se transforman en
        identidades, imágenes y experiencias visuales.
      </p>
      <p>
        Diseño gráfico, identidad visual y comunicación digital con atención
        al concepto, al detalle y a la manera en que cada marca se expresa.
      </p>
      <div className="about-signature">
        FLUG<span>®</span>
      </div>
    </div>
  );
}

function ContactModal({ email }: { email: string }) {
  const hasEmail = email.trim().length > 0;

  return (
    <div className="text-modal-content contact-content">
      <p className="modal-kicker">EMPECEMOS ALGO</p>
      <h2>
        ¿Tenés una idea?
        <br />
        <em>Hablemos.</em>
      </h2>
      <p>
        Contame qué estás imaginando y encontremos juntos la forma de llevarlo
        a cabo.
      </p>

      {hasEmail && (
        <a
          className="contact-action"
          href={`mailto:${email.trim()}`}
        >
          Escribir un email <span>↗</span>
        </a>
      )}
    </div>
  );
}
