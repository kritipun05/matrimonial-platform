"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { contactSchema } from "@/lib/validation";
import { SITE_CONFIG } from "@/lib/config";
import { useApp } from "@/context/AppProvider";
import { Badge, Button, Card, Input, Textarea } from "@/components/ui";

type ContactValues = z.infer<typeof contactSchema>;

export function ContactFormSection() {
  const { showToast } = useApp();
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Unable to send inquiry right now.");
      }
      setSubmitted(true);
      showToast({
        title: "Message received privately",
        description: `Thank you, ${values.name.split(" ")[0]}. Our concierge team will respond within one business day.`,
        variant: "success",
      });
      reset();
    } catch (err) {
      showToast({
        title: "Could not deliver message",
        description: err instanceof Error ? err.message : "Please try again shortly.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory">
      <section className="border-b border-border bg-beige/60 py-14 md:py-20">
        <div className="container-luxury text-center max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Discreet Concierge Support
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-charcoal">
            Contact{" "}
            <span className="italic font-medium text-burgundy">Aurelia</span>
          </h1>
          <p className="text-[15px] sm:text-base text-muted leading-relaxed">
            Have a question about verification, privacy settings, or Elite
            concierge matchmaking? Write to us in complete confidence.
          </p>
        </div>
      </section>

      <section className="container-luxury py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <Card variant="beige" className="p-6 sm:p-7 space-y-5">
              <Badge variant="verified">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.7} />
                Confidential Member Care
              </Badge>
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Direct Channels
              </h2>
              <ul className="space-y-4 text-sm text-charcoal/85">
                <li className="flex items-start gap-3">
                  <Mail className="h-4.5 w-4.5 text-burgundy shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-subtle">
                      Concierge Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium hover:text-burgundy transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4.5 w-4.5 text-burgundy shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-subtle">
                      Private Advisory Line
                    </p>
                    <p className="font-medium">{SITE_CONFIG.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4.5 w-4.5 text-burgundy shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-subtle">
                      Headquarters
                    </p>
                    <p className="font-medium leading-snug">{SITE_CONFIG.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4.5 w-4.5 text-burgundy shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-subtle">
                      Advisory Hours
                    </p>
                    <p className="font-medium">
                      Monday – Saturday, 9:00 AM – 7:00 PM EST
                    </p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Card variant="luxury" className="p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft border border-success/25 text-success">
                    <CheckCircle2 className="h-8 w-8" strokeWidth={1.7} />
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">
                    Thank You for Reaching Out
                  </h2>
                  <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                    Your inquiry has been routed discreetly to our Member Care
                    team. We typically respond within one business day.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-charcoal">
                      Send a Private Inquiry
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      All correspondence is strictly confidential.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Your Name"
                      placeholder="Full name"
                      error={errors.name?.message}
                      {...register("name")}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="you@example.com"
                      error={errors.email?.message}
                      {...register("email")}
                    />
                  </div>

                  <Input
                    label="Subject"
                    placeholder="e.g. Elite concierge consultation or verification help"
                    error={errors.subject?.message}
                    {...register("subject")}
                  />

                  <Textarea
                    label="How can we assist you?"
                    placeholder="Share your question or preferred time for a private callback…"
                    error={errors.message?.message}
                    rows={5}
                    {...register("message")}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={submitting}
                  >
                    <Send className="h-4 w-4" strokeWidth={1.7} />
                    Send Confidential Message
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
