const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-20 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 pb-16 border-b border-background/10">
          <div>
            <h3 className="font-display text-3xl font-black mb-4">
              SHADOW<span className="text-primary">.</span>
            </h3>
            <p className="text-background/60 leading-relaxed max-w-xs">
              A studio designing spaces where light meets detail.
            </p>
          </div>

          <div>
            <p className="font-mono-wide text-[10px] text-primary tracking-[0.25em] mb-5">QUICK LINKS</p>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Projects", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-background/70 hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-wide text-[10px] text-primary tracking-[0.25em] mb-5">CONTACT</p>
            <ul className="space-y-3 text-background/70">
              <li><a href="tel:+919445906050" className="hover:text-primary transition-colors">+91 94459 06050</a></li>
              <li><a href="mailto:shadow.architectsdesk@gmail.com" className="hover:text-primary transition-colors break-all">shadow.architectsdesk@gmail.com</a></li>
              <li>No.35, KMS Complex, Aranthangi Road, Pattukottai - 614601</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-background/50 text-xs font-mono-wide tracking-wider">
          <p>© {new Date().getFullYear()} SHADOW. ARCHITECTS. ALL RIGHTS RESERVED.</p>
          <p>STUDIO OF ARCHITECTURE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
