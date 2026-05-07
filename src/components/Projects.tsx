import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

const projects = [
  { img: p1, name: "Residential", category: "Interior · Chennai", year: "2024", h: "h-[420px] md:h-[520px]" },
  { img: p2, name: "Monochrome Living", category: "Interior · Chennai", year: "2024", h: "h-[420px] md:h-[420px]" },
  { img: p3, name: "Warm Wood Kitchen", category: "Interiors", year: "2025", h: "h-[420px] md:h-[600px]" },
  { img: p4, name: "Marble & Wood Foyer", category: "Luxury Interiors", year: "2026", h: "h-[420px] md:h-[420px]" },
  { img: p5, name: "Elegant Work Studio", category: "Interiors", year: "2025", h: "h-[420px] md:h-[520px]" },
  { img: p6, name: "Rooftop Terrace Lounge", category: "Outdoor Design", year: "2026", h: "h-[420px] md:h-[480px]" },
];

const Projects = () => {
  return (
    <section id="projects" className="py-28 md:py-40 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <p className="font-mono-wide text-xs text-primary mb-6">— SELECTED WORK</p>
            <h2 className="font-display text-5xl md:text-7xl font-black leading-[0.95]">
              Projects <span className="italic font-light text-secondary">&</span> portfolio
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground leading-relaxed">
            A collection of residences, interiors and commercial spaces shaped by light, material and craft.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 md:gap-8 [column-fill:_balance]">
          {projects.map((p) => (
            <article
              key={p.name}
              className="group break-inside-avoid mb-6 md:mb-8 bg-card rounded-sm overflow-hidden shadow-[var(--shadow-card)] hover-lift"
            >
              <div className={`image-zoom ${p.h}`}>
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-wide text-[10px] text-primary mb-2">
                    {p.category.toUpperCase()} · {p.year}
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">{p.name}</h3>
                </div>
                <span className="text-secondary text-2xl transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
