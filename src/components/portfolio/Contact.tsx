import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";
import { sendViaEmailJs } from "@/lib/emailjs";

import { Section } from "./Sections";

type Field = "name" | "email" | "subject" | "message";
const empty = { name: "", email: "", subject: "", message: "", trap: "" };

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string | undefined>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: async (input: { data: ContactInput }) => {
      // Saved first, so the message is kept even if the email cannot be sent.
      const result = await send(input);
      if (result.ok && !input.data.trap) {
        try {
          await sendViaEmailJs(input.data);
        } catch (err) {
          console.error(err);
        }
      }
      return result;
    },
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
        toast.success("Your message was received.");
      } else {
        toast.error("Your message could not be saved. Please try again.");
      }
    },
    onError: () => toast.error("Your message could not be saved. Please try again."),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = (["name", "email", "subject", "message"] as const).find((k) => next[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setErrors({});
    setSent(false);
    mutation.mutate({ data: parsed.data });
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    required: true,
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      // An error clears as soon as the visitor starts correcting the field.
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
    onBlur: () => {
      if (!values[name].trim()) return; // untouched fields are checked on send
      const result = contactSchema.shape[name].safeParse(values[name]);
      setErrors((prev) => ({
        ...prev,
        [name]: result.success ? undefined : result.error.issues[0]?.message,
      }));
    },
    className: "bg-background/60",
  });

  const error = (name: Field) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} role="alert" className="text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Github, label: "GitHub", value: "github.com/samiamommi25", href: profile.github },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/samia-jannat-mommy",
      href: profile.linkedin,
    },
  ];

  return (
    <Section id="contact" eyebrow="07 — Contact" title="Get in Touch">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <ul className="grid gap-3 self-start">
          {details.map(({ icon: Icon, label, value, href }) => (
            <li
              key={label}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card/60 p-4 transition-colors duration-300 hover:border-primary/25"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-widest text-sage-soft">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block font-medium [overflow-wrap:anywhere] transition-colors hover:text-primary"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-medium [overflow-wrap:anywhere]">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <form
          onSubmit={onSubmit}
          noValidate
          className="grid gap-5 rounded-xl border border-border bg-card/60 p-5 sm:p-6 lg:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid content-start gap-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input {...field("name")} autoComplete="name" maxLength={100} />
              {error("name")}
            </div>
            <div className="grid content-start gap-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input {...field("email")} type="email" autoComplete="email" maxLength={255} />
              {error("email")}
            </div>
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="contact-subject">Subject</Label>
            <Input {...field("subject")} maxLength={150} />
            {error("subject")}
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea {...field("message")} rows={6} maxLength={2000} />
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">{error("message")}</div>
              <p className="shrink-0 font-mono text-xs text-muted-foreground">
                {values.message.length}/2000
              </p>
            </div>
          </div>
          <div className="hidden" aria-hidden>
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.trap}
              onChange={(e) => setValues((v) => ({ ...v, trap: e.target.value }))}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 shadow-cta sm:w-auto text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending ? "Sending…" : "Send Message"}
            </button>
            {sent ? (
              <p role="status" className="inline-flex items-center gap-2 text-sm text-primary">
                <CheckCircle2 className="size-4" /> Thank you — your message was received.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  );
}
