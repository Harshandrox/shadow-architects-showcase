import { Building2, Sofa, Compass, HardHat, Map, TreePine } from "lucide-react";

const services = [
  { icon: Building2, title: "Architecture", desc: "Considered architectural design rooted in light, proportion and material truth." },
  { icon: Sofa, title: "Interiors", desc: "Tactile, layered interiors crafted to feel as good as they look." },
  { icon: Compass, title: "Design + Consultation", desc: "Strategic design guidance — from feasibility to final material palette." },
  { icon: HardHat, title: "Execution", desc: "End-to-end project delivery with trusted craftsmen and contractors." },
  { icon: Map, title: "Planning", desc: "Master planning and space planning for residential and commercial projects." },
  { icon: TreePine, title: "Landscape", desc: "Outdoor environments designed in dialogue with built form and climate." },
];

const Services = () => {
  return (
    <section id="services" className="py-28 md:py-40 bg-muted">
      <div className="container">
        <div className="max-w-3xl mb-20">
          <p className="font-mono-wide text-xs text-primary mb-6">— WHAT WE DO</p>
          <h2 className="font-display text-5xl md:text-7xl font-black leading-[0.95] mb-6">
            Services <span className="italic font-light text-secondary">crafted</span> end to end.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Six disciplines, one studio — woven together to deliver a complete architectural experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group bg-card p-10 hover-lift shadow-[var(--shadow-card)] rounded-sm border border-border/40"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-8 transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                <s.icon size={26} strokeWidth={1.5} />
              </div>
              <p className="font-mono-wide text-[10px] text-muted-foreground mb-2">
                0{i + 1} / 0{services.length}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {s.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
