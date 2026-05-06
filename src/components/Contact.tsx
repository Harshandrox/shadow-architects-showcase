import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, Instagram, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(6, "Phone is required").max(20),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    toast({ title: "Thank you", description: "We'll be in touch shortly." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 md:py-40 bg-muted">
      <div className="container">
        <div className="max-w-3xl mb-20">
          <p className="font-mono-wide text-xs text-primary mb-6">— GET IN TOUCH</p>
          <h2 className="font-display text-5xl md:text-7xl font-black leading-[0.95]">
            Let's design <span className="italic font-light text-secondary">together.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <form onSubmit={handleSubmit} className="lg:col-span-3 bg-card p-8 md:p-12 rounded-sm shadow-[var(--shadow-card)]">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
            </div>
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} />
            <div className="mt-6">
              <label className="font-mono-wide text-[10px] text-muted-foreground tracking-[0.25em]">MESSAGE</label>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="mt-2 w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-foreground resize-none transition-colors"
              />
              {errors.message && <p className="text-destructive text-xs mt-2">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="mt-10 inline-flex items-center bg-primary text-primary-foreground px-10 py-4 text-xs font-mono-wide tracking-[0.25em] hover:bg-secondary transition-all duration-500 hover:shadow-[var(--shadow-elegant)] group"
            >
              SEND MESSAGE
              <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>

          <div className="lg:col-span-2 space-y-8">
            <InfoItem icon={Phone} label="Phone">
              <a href="tel:+917019544883" className="block hover:text-primary transition-colors">+91 70195 44883</a>
              <a href="tel:+919445906050" className="block hover:text-primary transition-colors">+91 94459 06050</a>
            </InfoItem>
            <InfoItem icon={Mail} label="Email">
              <a href="mailto:shadow.architectsdesk@gmail.com" className="hover:text-primary transition-colors break-all">
                shadow.architectsdesk@gmail.com
              </a>
            </InfoItem>
            <InfoItem icon={Instagram} label="Instagram">
              <a
                href="https://instagram.com/shadow.architects"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                @shadow.architects
              </a>
            </InfoItem>
            <InfoItem icon={MapPin} label="Studio">
              No.35, KMS Complex, Aranthangi Road,<br />Pattukottai - 614601
            </InfoItem>
          </div>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, name, value, onChange, error, type = "text" }: any) => (
  <div>
    <label className="font-mono-wide text-[10px] text-muted-foreground tracking-[0.25em]">{label.toUpperCase()}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="mt-2 w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 text-foreground transition-colors"
    />
    {error && <p className="text-destructive text-xs mt-2">{error}</p>}
  </div>
);

const InfoItem = ({ icon: Icon, label, children }: any) => (
  <div className="flex gap-5">
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
      <Icon size={20} strokeWidth={1.5} />
    </div>
    <div>
      <p className="font-mono-wide text-[10px] text-primary tracking-[0.25em] mb-2">{label.toUpperCase()}</p>
      <div className="text-foreground leading-relaxed">{children}</div>
    </div>
  </div>
);

export default Contact;
