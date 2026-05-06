import heroImg from "@/assets/hero.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Warm minimalist architectural interior with natural light and shadow"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero-overlay)" }}
      />

      <div className="container relative z-10 pt-24 pb-20">
        <p className="font-mono-wide text-xs md:text-sm text-primary-foreground/80 mb-6 animate-fade-in">
          STUDIO OF ARCHITECTURE — EST. INDIA
        </p>
        <h1 className="font-display font-black text-primary-foreground leading-[0.9] text-7xl sm:text-8xl md:text-[10rem] lg:text-[14rem] tracking-tighter animate-fade-up">
          SHADOW<span className="text-primary">.</span>
        </h1>
        <p
          className="mt-8 max-w-xl font-display italic text-xl md:text-2xl text-primary-foreground/90 animate-fade-up"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          We design spaces where light meets detail.
        </p>

        <div
          className="mt-12 flex flex-col sm:flex-row gap-4 animate-fade-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <a
            href="#projects"
            className="group inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-xs font-mono-wide tracking-[0.25em] hover:bg-secondary transition-all duration-500 hover:shadow-[var(--shadow-elegant)]"
          >
            VIEW PROJECTS
            <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center border border-primary-foreground/70 text-primary-foreground px-8 py-4 text-xs font-mono-wide tracking-[0.25em] hover:bg-primary-foreground hover:text-foreground transition-all duration-500"
          >
            START A PROJECT
            <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-primary-foreground/60 animate-float">
        <span className="font-mono-wide text-[10px] tracking-[0.3em]">SCROLL</span>
        <div className="w-px h-10 bg-primary-foreground/40" />
      </div>
    </section>
  );
};

export default Hero;
