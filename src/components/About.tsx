import aboutImg from "@/assets/about.jpg";
import mohanraj from "@/assets/team-mohanraj.jpg";
import akalya from "@/assets/team-akalya.jpg";

const team = [
  {
    name: "Architect Mohanraj",
    role: "Co-Founder · Principal Architect",
    img: mohanraj,
    bio: "Driven by quiet detail and material honesty, Mohanraj leads our architectural vision with a focus on light, proportion and place.",
  },
  {
    name: "Architect Akalya",
    role: "Co-Founder · Interior Lead",
    img: akalya,
    bio: "Akalya shapes interiors that feel calm and considered — pairing texture, craft and function into spaces made to be lived in.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-28 md:py-40 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-28">
          <div className="image-zoom rounded-sm">
            <img
              src={aboutImg}
              alt="Warm light and shadow on a plaster wall"
              loading="lazy"
              width={1200}
              height={1400}
              className="w-full h-[500px] md:h-[640px] object-cover"
            />
          </div>
          <div>
            <p className="font-mono-wide text-xs text-primary mb-6">— ABOUT US</p>
            <h2 className="font-display text-5xl md:text-7xl font-black text-foreground leading-[0.95] mb-2">
              Studio of
            </h2>
            <h2 className="font-display italic text-5xl md:text-7xl font-light text-secondary leading-[0.95] mb-10">
              Architecture
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              SHADOW. is a multidisciplinary architecture and interior design studio rooted in
              warmth, craft, and a deep respect for context. We believe great architecture is felt
              before it is seen — in the way light enters a room, the touch of a wall, the quiet
              rhythm of a doorway.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From private residences to commercial spaces, we work closely with our clients to
              shape environments that are timeless, tactile, and unmistakably their own.
            </p>
          </div>
        </div>

        <div className="text-center mb-16">
          <p className="font-mono-wide text-xs text-primary mb-4">— THE TEAM</p>
          <h3 className="font-display text-4xl md:text-6xl font-black">Meet the Architects</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {team.map((m) => (
            <div key={m.name} className="bg-card hover-lift shadow-[var(--shadow-card)] rounded-sm overflow-hidden">
              <div className="image-zoom">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="p-8">
                <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground">{m.name}</h4>
                <p className="font-mono-wide text-[11px] text-primary mt-2 mb-4">{m.role}</p>
                <p className="text-muted-foreground leading-relaxed">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
