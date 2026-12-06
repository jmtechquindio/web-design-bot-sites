import React, { useState } from "react";
import { SECTIONS, SectionData, SITE_LAYOUT, SITE_LOGO } from "../data/siteContent";

function getBackgroundStyle(mode: string): React.CSSProperties {
  if (mode === "primary") return { background: "var(--color-primary)", color: "#ffffff" };
  if (mode === "secondary") return { background: "var(--color-secondary)", color: "#ffffff" };
  if (mode === "background") return { background: "var(--color-bg)" };
  return { background: "var(--color-surface)" };
}

export const SectionRenderer: React.FC<{ section: SectionData }> = ({ section }) => {
  const [submitted, setSubmitted] = useState(false);
  const bgStyle = getBackgroundStyle(section.background_mode);
  const gridClass = SITE_LAYOUT === "bento_grid" ? "bento-grid" : "card-grid";

  if (section.type === "header") {
    const navSections = SECTIONS.filter((s) => !["header", "hero", "footer", "cta"].includes(s.type)).slice(0, 5);
    return (
      <header style={{ ...bgStyle, padding: `${section.padding_y}px 0`, borderBottom: "var(--border-card)" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <strong style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
            {SITE_LOGO && <img src={SITE_LOGO} alt={`Logo ${section.title}`} style={{ width: 32, height: 32, objectFit: "contain", borderRadius: 6 }} />}
            {section.title}
          </strong>
          <nav aria-label="Navegación principal" style={{ display: "flex", gap: "1.25rem", alignItems: "center", flexWrap: "wrap" }}>
            {navSections.map((ns) => (
              <a key={ns.id} href={`#${ns.type}`} style={{ color: "inherit", textDecoration: "none", textTransform: "capitalize" }}>
                {ns.type.replace(/_/g, " ")}
              </a>
            ))}
            {section.cta_label && <a className="btn-primary" href={section.cta_href || "#contacto"}>{section.cta_label}</a>}
          </nav>
        </div>
      </header>
    );
  }

  if (section.type === "footer") {
    return (
      <footer style={{ ...bgStyle, padding: `${section.padding_y}px 0` }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <strong>{section.title}</strong>
            <p style={{ margin: "0.25rem 0 0", opacity: 0.85 }}>{section.subtitle}</p>
          </div>
          <p style={{ margin: 0, opacity: 0.85 }}>{section.body}</p>
        </div>
      </footer>
    );
  }

  return (
    <section id={section.type} style={{ ...bgStyle, padding: `${section.padding_y}px 0` }}>
      <div className="container">
        {section.type === "hero" ? (
          <div className="split-grid">
            <div>
              <h1>{section.title}</h1>
              {section.subtitle && <p style={{ fontSize: "1.15rem", opacity: 0.9 }}>{section.subtitle}</p>}
              {section.body && <p style={{ opacity: 0.85 }}>{section.body}</p>}
              {section.cta_label && <a className="btn-primary" href={section.cta_href || "#contacto"}>{section.cta_label}</a>}
            </div>
            <div className="card" style={{ minHeight: "220px", display: "grid", placeItems: "center", textAlign: "center" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: "var(--color-primary)" }}>Vista de marca</p>
                <p style={{ margin: "0.5rem 0 0", opacity: 0.8 }}>{section.subtitle || section.title}</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <h2>{section.title}</h2>
            {section.subtitle && <p style={{ opacity: 0.85, maxWidth: "65ch" }}>{section.subtitle}</p>}
            {section.body && <p style={{ maxWidth: "70ch" }}>{section.body}</p>}
            {section.items.length > 0 && (
              <div className={gridClass}>
                {section.items.map((item, idx) => (
                  <article key={idx} className="card">
                    <h3>{item.title}</h3>
                    <p style={{ margin: 0, opacity: 0.85 }}>{item.description}</p>
                  </article>
                ))}
              </div>
            )}
            {(section.type === "contacto" || section.type === "formularios") && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="card"
                style={{ marginTop: "1.25rem", display: "grid", gap: "0.75rem", maxWidth: "540px" }}
              >
                <label>
                  Nombre
                  <input required type="text" placeholder="Tu nombre" style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }} />
                </label>
                <label>
                  Correo electrónico
                  <input required type="email" placeholder="tu@correo.com" style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }} />
                </label>
                <label>
                  Mensaje
                  <textarea rows={3} placeholder="¿En qué podemos ayudarte?" style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }} />
                </label>
                <button className="btn-primary" type="submit">{section.cta_label || "Enviar"}</button>
                {submitted && <p role="status" style={{ margin: 0, color: "var(--color-primary)", fontWeight: 600 }}>Mensaje enviado correctamente.</p>}
              </form>
            )}
            {section.cta_label && section.type !== "contacto" && section.type !== "formularios" && (
              <div style={{ marginTop: "1.25rem" }}>
                <a className="btn-primary" href={section.cta_href || "#contacto"}>{section.cta_label}</a>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
