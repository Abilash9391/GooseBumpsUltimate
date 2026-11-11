"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Users, Calendar, Target, Handshake } from "lucide-react";
import { toast } from "sonner";
import { useState, type ComponentType, type FormEvent } from "react";
import { Footer } from "@/components/Footer";
import { contactCategories, type ContactCategory } from "@/data/contacts";
import { Navbar } from "@/components/Navbar";
import { PageBreadcrumbs } from "@/components/Breadcrumbs";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/site";
import { useLocationHash } from "@/hooks/use-location-hash";

const iconMap: Record<string, ComponentType<Record<string, unknown>>> = {
  Users,
  Calendar,
  Target,
  Handshake,
  Mail,
};

const contactInfo: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  content: string;
  href?: string;
}[] = [
  {
    icon: MapPin,
    title: "Practice Location",
    content: "Central Park Fields, Sports District, City 12345",
  },
  { icon: Phone, title: "Phone", content: CONTACT_PHONE, href: CONTACT_PHONE_HREF },
  { icon: Mail, title: "Main Email", content: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Clock, title: "Practice Times", content: "Tue & Thu: 7PM-9PM" },
];

/** Lets long email addresses wrap after the "@" instead of mid-word. */
function WrappableText({ text }: { text: string }) {
  const at = text.indexOf("@");
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at + 1)}
      <wbr />
      {text.slice(at + 1)}
    </>
  );
}

const SEND_ERROR_FALLBACK = `Couldn't send your message. Please try again or email ${CONTACT_EMAIL}.`;



export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ContactCategory>(contactCategories[0]);

  // Deep links such as /contact#sponsorship preselect that enquiry type.
  useLocationHash((hash, isChange) => {
    const category = contactCategories.find((c) => c.id === hash);
    if (!category) return;
    setSelectedCategory(category);
    if (isChange) {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      category: selectedCategory.id,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(
          res.status === 400 && typeof result.error === "string"
            ? `${result.error}. Please check the form and try again.`
            : SEND_ERROR_FALLBACK
        );
        return;
      }

      toast.success("Message sent! We'll get back to you soon.");
      form.reset();
    } catch {
      toast.error(SEND_ERROR_FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageBreadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
      <section id="contact-hero" className="pt-8 pb-12 lg:pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 uppercase tracking-wider">
              Contact
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              GET IN <span className="text-primary">TOUCH</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Reach out to us with your enquiries. We're here to help and answer any questions you might have.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-16">
            {contactCategories.map((category) => {
              const IconComponent = iconMap[category.icon];
              const isSelected = selectedCategory.id === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <IconComponent
                    className={`w-6 h-6 mb-2 ${
                      isSelected ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <p
                    className={`font-semibold text-sm ${
                      isSelected ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {category.title.split(" ")[0]}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            <div className="lg:col-span-2" id="contact-form">
              <Card className="p-6 md:p-8 border-border">
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    {selectedCategory.title}
                  </h2>
                  <p className="text-muted-foreground">{selectedCategory.description}</p>
                  <a
                    href={`mailto:${selectedCategory.email}`}
                    className="text-primary font-semibold mt-3 flex items-center gap-2 w-fit max-w-full"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="[overflow-wrap:anywhere]">
                      <WrappableText text={selectedCategory.email} />
                    </span>
                  </a>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact-firstName">First Name</Label>
                      <Input
                        id="contact-firstName"
                        name="firstName"
                        autoComplete="given-name"
                        placeholder="Your first name"
                        className="bg-muted border-border"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-lastName">Last Name</Label>
                      <Input
                        id="contact-lastName"
                        name="lastName"
                        autoComplete="family-name"
                        placeholder="Your last name"
                        className="bg-muted border-border"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      placeholder="you@example.com"
                      className="bg-muted border-border"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-phone">Phone (Optional)</Label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      autoComplete="tel"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      placeholder="e.g. Inquiry about training sessions"
                      className="bg-muted border-border"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us more about your enquiry..."
                      rows={5}
                      className="bg-muted border-border resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full uppercase tracking-wider font-semibold"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Card>
            </div>

            <div id="contact-info">
              <Card className="p-6 md:p-8 border-border lg:sticky lg:top-28">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => {
                    const IconComp = item.icon;
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <IconComp className="w-5 h-5 text-primary mt-1" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">{item.title}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-muted-foreground text-sm [overflow-wrap:anywhere] hover:text-primary"
                            >
                              <WrappableText text={item.content} />
                            </a>
                          ) : (
                            <p className="text-muted-foreground text-sm">{item.content}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
