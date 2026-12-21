"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  CONTACT_INTEREST_OPTIONS,
  CONTACT_LIMITS,
  type ContactFieldErrors,
  type ContactFormValues,
  validateContactFields,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  interest: "",
  message: "",
};

const FIELD_BASE =
  "w-full rounded-xl bg-background border-0 shadow-sm text-base text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (
      !TURNSTILE_SITE_KEY ||
      !widgetContainerRef.current ||
      !window.turnstile ||
      widgetIdRef.current
    ) {
      return;
    }

    widgetIdRef.current = window.turnstile.render(widgetContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      callback: (token) => {
        setTurnstileToken(token);
        setSubmitError(null);
      },
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, []);

  const resetWidget = useCallback(() => {
    setTurnstileToken("");
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, []);

  useEffect(() => {
    if (!isSubmitted) renderWidget();
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [isSubmitted, renderWidget]);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const { values: cleaned, errors: nextErrors } = validateContactFields(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!turnstileToken) {
      setSubmitError("Please complete the verification check.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...cleaned, turnstileToken }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      } | null;

      if (!response.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors);
        setSubmitError(
          data?.error ||
            "We couldn't send your message right now. Please try again or email info@mokominds.com."
        );
        resetWidget();
        return;
      }

      setValues(cleaned);
      setTurnstileToken("");
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "Network error. Please check your connection and try again, or email info@mokominds.com."
      );
      resetWidget();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitError(null);
    setTurnstileToken("");
    setIsSubmitted(false);
  };

  const fieldClasses = (hasError: boolean) =>
    cn(
      FIELD_BASE,
      hasError
        ? "ring-2 ring-error-text focus:ring-2 focus:ring-error-text"
        : "focus:ring-2 focus:ring-primary"
    );

  if (isSubmitted) {
    return (
      <div className="rounded-2xl bg-background text-foreground p-8 lg:p-12 shadow-sm flex flex-col items-center justify-center text-center min-h-[380px]">
        <CheckCircle2 className="size-10 text-secondary mb-4" strokeWidth={1.75} aria-hidden="true" />
        <h3 className="text-2xl font-bold tracking-tight text-foreground mb-3">Message Sent</h3>
        <p className="text-muted-foreground max-w-sm mb-8">
          Thank you for reaching out, {values.name.trim()}. We&apos;ll get back to you at{" "}
          <span className="font-medium text-foreground">{values.email.trim()}</span> shortly.
        </p>
        <Button
          type="button"
          onClick={handleReset}
          className="h-11 px-6 text-foreground font-bold select-none"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <>
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderWidget}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-background px-4 py-3 text-sm font-medium text-error-text shadow-sm"
          >
            <AlertCircle className="size-4 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-secondary-foreground">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name}
              value={values.name}
              onChange={(e) => handleChange("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="e.g. Priya Sharma"
              className={cn(fieldClasses(Boolean(errors.name)), "h-12 px-4")}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-secondary-foreground">
              Your Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              maxLength={CONTACT_LIMITS.email}
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="priya@example.com"
              className={cn(fieldClasses(Boolean(errors.email)), "h-12 px-4")}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm font-semibold text-secondary-foreground">
              Phone Number <span className="font-normal">(optional)</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              maxLength={CONTACT_LIMITS.phone}
              value={values.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              placeholder="+91 98765 43210"
              className={cn(fieldClasses(Boolean(errors.phone)), "h-12 px-4")}
            />
            {errors.phone && (
              <p id="phone-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="organization" className="text-sm font-semibold text-secondary-foreground">
              School / Learning Centre <span className="font-normal">(optional)</span>
            </label>
            <input
              type="text"
              id="organization"
              name="organization"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.organization}
              value={values.organization}
              onChange={(e) => handleChange("organization", e.target.value)}
              aria-invalid={Boolean(errors.organization)}
              aria-describedby={errors.organization ? "organization-error" : undefined}
              placeholder="e.g. Green Valley Public School"
              className={cn(fieldClasses(Boolean(errors.organization)), "h-12 px-4")}
            />
            {errors.organization && (
              <p id="organization-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
                {errors.organization}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="interest" className="text-sm font-semibold text-secondary-foreground">
            How can we help? *
          </label>
          <div className="grid grid-cols-[1fr_2.5rem] items-center">
            <select
              id="interest"
              name="interest"
              value={values.interest}
              onChange={(e) => handleChange("interest", e.target.value)}
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={errors.interest ? "interest-error" : undefined}
              className={cn(fieldClasses(Boolean(errors.interest)), "col-span-full row-start-1 h-12 appearance-none pl-4 pr-10")}
            >
              <option value="" disabled>
                Select an area of interest...
              </option>
              {CONTACT_INTEREST_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none col-start-2 row-start-1 place-self-center size-4 text-foreground"
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>
          {errors.interest && (
            <p id="interest-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
              {errors.interest}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-semibold text-secondary-foreground">
            Your Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={CONTACT_LIMITS.message}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Tell us a little bit about what you're looking for..."
            className={cn(fieldClasses(Boolean(errors.message)), "p-4 resize-y min-h-[132px]")}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-error-text">
              {errors.message}
            </p>
          )}
        </div>

        {TURNSTILE_SITE_KEY && <div ref={widgetContainerRef} className="min-h-[65px]" />}

        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full h-12 rounded-xl text-base font-bold text-foreground shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background select-none"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </div>
      </form>
    </>
  );
}
