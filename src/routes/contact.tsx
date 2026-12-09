import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FaqSection, FinalCta, PageHero, Section, SectionHeading, TrustBadges } from "@/components/sections";
import { trustBadges } from "@/data/site";
import { emptyFeedback, feedbackSchema, type FeedbackInput } from "@/lib/feedback-schema";
import { submitFeedback } from "@/lib/feedback.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact PYROTASK | Talk to an AI Automation Expert" },
      {
        name: "description",
        content:
          "Contact PYROTASK in Gurgaon, India. Send feedback or ask about AI automation for your business.",
      },
      { property: "og:title", content: "Contact PYROTASK | AI Automation" },
      {
        property: "og:description",
        content: "Send feedback or a question to the PYROTASK team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://automate-with-us.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://automate-with-us.lovable.app/contact" }],
  }),
  component: ContactPage,
});

const contactFaqs = [
  {
    q: "How fast do you reply?",
    a: "Within one business day, usually much sooner. Urgent enquiries get same-day responses.",
  },
  {
    q: "Do you take calls outside India business hours?",
    a: "Yes. We schedule calls in your local time across the USA, Canada, UK, and Australia.",
  },
  {
    q: "Can I just ask a question without booking?",
    a: "Absolutely. Use the form and we will give you a straight answer with no sales pressure.",
  },
];

function ContactPage() {
  const saveFeedback = useServerFn(submitFeedback);
  const [form, setForm] = useState<FeedbackInput>(emptyFeedback);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = feedbackSchema.safeParse(form);
    if (!parsed.success) {
      setSubmitError(parsed.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await saveFeedback({ data: parsed.data });
      setForm(emptyFeedback);
      setSent(true);
    } catch {
      setSubmitError("We couldn't save your feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's talk about <span className="text-gradient-brand">your busy work</span>
          </>
        }
        subtitle="Share feedback or ask a question. Your message is saved securely for our team to review."
        secondaryCta={{ to: "/book", label: "Book a Call Instead" }}
      />

      <Section muted className="py-12">
        <TrustBadges items={trustBadges} />
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading align="left" eyebrow="Reach us" title="Contact details" />
            <div className="mt-8 space-y-5">
              {[
                { icon: MapPin, label: "Office", value: "Sector 22, Gurgaon, Haryana, India 122015" },
                { icon: Mail, label: "Email", value: "sales.leadforgeai@gmail.com" },
                { icon: Phone, label: "Phone / WhatsApp", value: "+91 92626 59028" },
                { icon: Clock, label: "Response time", value: "Within 1 business day" },
                { icon: MessageSquare, label: "Regions served", value: "USA · Canada · UK · Australia" },
              ].map((item) => (
                <div key={item.label} className="surface-card flex items-start gap-4 p-5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {item.label}
                    </p>
                    {item.label === "Phone / WhatsApp" ? (
                      <a
                        className="mt-1 inline-block text-sm text-primary underline"
                        href="https://wa.me/919262659028?text=Hi%2C%20I%E2%80%99m%20interested%20in%20AI%20automation.%20I%E2%80%99d%20like%20to%20know%20more."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.value} · Chat on WhatsApp
                      </a>
                    ) : (
                      <p className="mt-1 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <form id="feedback" className="surface-card p-8" onSubmit={handleSubmit} noValidate>
              <h2 className="text-xl font-semibold">Share your feedback</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Tell us what you think or how we can help. Your feedback is saved for our team.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Jane Miller"
                    autoComplete="name"
                    maxLength={100}
                    required
                    value={form.fullName}
                    onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Work email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@company.com"
                    autoComplete="email"
                    maxLength={255}
                    required
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Miller & Co"
                    maxLength={120}
                    value={form.companyName}
                    onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    name="country"
                    placeholder="United States"
                    maxLength={80}
                    value={form.country}
                    onChange={(event) => setForm((current) => ({ ...current, country: event.target.value }))}
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="We miss too many calls after hours and our follow-up is slow..."
                    minLength={10}
                    maxLength={2000}
                    required
                    value={form.feedback}
                    onChange={(event) => setForm((current) => ({ ...current, feedback: event.target.value }))}
                  />
                </div>
              </div>

              {submitError && (
                <p className="mt-4 text-sm text-destructive" role="alert">
                  {submitError}
                </p>
              )}

              <Button type="submit" size="lg" className="mt-6 w-full rounded-full" disabled={submitting}>
                {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
                {submitting ? "Saving feedback..." : "Send Feedback"}
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                We never share your details. Your message is saved securely.
              </p>
            </form>
          </div>
        </div>
      </Section>

      <Section muted>
        <SectionHeading eyebrow="FAQ" title="Before you write to us" />
        <FaqSection items={contactFaqs} />
      </Section>

      <FinalCta title="Rather talk it through?" subtitle="Grab a free 30-minute slot and get a live walkthrough of what AI could do for your team." />

      <Dialog open={sent} onOpenChange={setSent}>
        <DialogContent className="animate-scale-in max-w-md text-center">
          <DialogHeader>
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
              <CheckCircle2 className="size-7" />
            </span>
            <DialogTitle className="mt-3 text-2xl">Feedback received</DialogTitle>
            <DialogDescription className="pt-1 leading-relaxed">
              Thank you. Your feedback has been saved for the PYROTASK team.
            </DialogDescription>
          </DialogHeader>
          <Button className="mt-3 rounded-full" onClick={() => setSent(false)}>
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
