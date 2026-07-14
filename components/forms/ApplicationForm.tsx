"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { FormField, fieldClass } from "@/components/forms/FormField";
import { FormProgress } from "@/components/forms/FormProgress";
import { FormStep } from "@/components/forms/FormStep";
import {
  industryOptions,
  revenueOptions,
  authorityGoalOptions,
  investmentReadinessOptions,
  decisionTimelineOptions,
} from "@/data/application-options";
import {
  applicationSchema,
  type ApplicationInput,
} from "@/lib/application-schema";
import { trackEvent, trackOnce } from "@/lib/analytics";
import { getUtm } from "@/lib/utm";

const schema = applicationSchema;
type FormValues = ApplicationInput;

const steps = [
  {
    title: "Personal Information",
    description: "How can we reach you?",
    fields: ["fullName", "email", "phone", "instagramUrl"] as const,
  },
  {
    title: "Business Information",
    description: "Tell us about your business.",
    fields: [
      "businessName",
      "industry",
      "currentJobRole",
      "monthlyRevenueRange",
    ] as const,
  },
  {
    title: "Authority Goals",
    description: "What are you trying to achieve?",
    fields: ["authorityGoal", "biggestChallenge", "applicationReason"] as const,
  },
  {
    title: "Readiness",
    description: "Your timeline and commitment.",
    fields: ["investmentReadiness", "decisionTimeline", "confirmation"] as const,
  },
];

/**
 * Submits the application to the server route, which validates again,
 * persists to Supabase, and triggers emails. Returns the parsed JSON.
 */
async function submitApplication(values: FormValues) {
  const res = await fetch("/api/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error ?? "Submission failed");
  }
  return data;
}

type Status = "idle" | "submitting" | "dev" | "error";

export function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const startedRef = useRef(false);
  const router = useRouter();

  const {
    register,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      instagramUrl: "",
      businessName: "",
      industry: "",
      currentJobRole: "",
      monthlyRevenueRange: "",
      authorityGoal: "",
      biggestChallenge: "",
      applicationReason: "",
      investmentReadiness: "",
      decisionTimeline: "",
      confirmation: false,
    },
  });

  const isLast = step === steps.length - 1;

  const next = async () => {
    const valid = await trigger(
      steps[step].fields as unknown as (keyof FormValues)[],
    );
    if (valid) {
      if (!startedRef.current) {
        startedRef.current = true;
        trackEvent("application_started");
      }
      trackEvent("application_step_completed", { step: step + 1 });
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (values: FormValues) => {
    if (status === "submitting") return; // prevent duplicate submissions
    setStatus("submitting");
    const payload = { ...values, ...getUtm() };
    try {
      const result = await submitApplication(payload);
      if (result.dev) {
        // Explicit development fallback: validated but NOT persisted.
        // Never claim production success or redirect to /thank-you.
        trackEvent("application_dev_submitted");
        setStatus("dev");
        return;
      }
      trackOnce("application_submitted");
      router.push("/thank-you");
    } catch {
      trackEvent("application_failed");
      setStatus("error");
    }
  };

  if (status === "dev") {
    return (
      <div className="rounded-3xl border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent p-10 text-center sm:p-14">
        <h2 className="font-serif text-3xl text-white sm:text-4xl">
          Application validated (dev mode)
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          Development mode: your submission passed validation and reached the
          server, but no database is configured, so nothing was saved. In
          production this confirms receipt and redirects to the confirmation
          page.
        </p>
        <div className="mt-8">
          <Button href="/" variant="outline">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const current = steps[step];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormProgress steps={steps} current={step} />

      <div className="rounded-3xl border border-white/10 bg-ink p-6 sm:p-10">
        <FormStep title={current.title} description={current.description}>
          {step === 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField label="Full Name" htmlFor="fullName" required error={errors.fullName?.message}>
                <input id="fullName" className={fieldClass} placeholder="Jane Doe" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} {...register("fullName")} />
              </FormField>
              <FormField label="Email" htmlFor="email" required error={errors.email?.message}>
                <input id="email" type="email" className={fieldClass} placeholder="jane@business.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
              </FormField>
              <FormField label="Phone Number" htmlFor="phone" required error={errors.phone?.message}>
                <input id="phone" type="tel" className={fieldClass} placeholder="+91 ..." aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
              </FormField>
              <FormField label="Instagram Profile" htmlFor="instagramUrl" required error={errors.instagramUrl?.message}>
                <input id="instagramUrl" className={fieldClass} placeholder="@handle or URL" aria-invalid={!!errors.instagramUrl} aria-describedby={errors.instagramUrl ? "instagramUrl-error" : undefined} {...register("instagramUrl")} />
              </FormField>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField label="Business Name" htmlFor="businessName" required error={errors.businessName?.message}>
                <input id="businessName" className={fieldClass} placeholder="Your business" aria-invalid={!!errors.businessName} aria-describedby={errors.businessName ? "businessName-error" : undefined} {...register("businessName")} />
              </FormField>
              <FormField label="Current Job Role" htmlFor="currentJobRole" required error={errors.currentJobRole?.message}>
                <input id="currentJobRole" className={fieldClass} placeholder="Founder, Coach, etc." aria-invalid={!!errors.currentJobRole} aria-describedby={errors.currentJobRole ? "currentJobRole-error" : undefined} {...register("currentJobRole")} />
              </FormField>
              <FormField label="Industry" htmlFor="industry" required error={errors.industry?.message}>
                <select id="industry" className={fieldClass} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? "industry-error" : undefined} {...register("industry")} defaultValue="">
                  <option value="" disabled>Select industry</option>
                  {industryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </FormField>
              <FormField label="Monthly Revenue Range" htmlFor="monthlyRevenueRange" required error={errors.monthlyRevenueRange?.message}>
                <select id="monthlyRevenueRange" className={fieldClass} aria-invalid={!!errors.monthlyRevenueRange} aria-describedby={errors.monthlyRevenueRange ? "monthlyRevenueRange-error" : undefined} {...register("monthlyRevenueRange")} defaultValue="">
                  <option value="" disabled>Select range</option>
                  {revenueOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </FormField>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-6">
              <FormField label="Primary Authority Goal" htmlFor="authorityGoal" required error={errors.authorityGoal?.message}>
                <select id="authorityGoal" className={fieldClass} aria-invalid={!!errors.authorityGoal} aria-describedby={errors.authorityGoal ? "authorityGoal-error" : undefined} {...register("authorityGoal")} defaultValue="">
                  <option value="" disabled>Select goal</option>
                  {authorityGoalOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </FormField>
              <FormField label="Biggest Current Challenge" htmlFor="biggestChallenge" required error={errors.biggestChallenge?.message}>
                <textarea id="biggestChallenge" rows={4} className={fieldClass} placeholder="What is holding you back right now?" aria-invalid={!!errors.biggestChallenge} aria-describedby={errors.biggestChallenge ? "biggestChallenge-error" : undefined} {...register("biggestChallenge")} />
              </FormField>
              <FormField label="Why do you want to join GOAT Mastermind?" htmlFor="applicationReason" required error={errors.applicationReason?.message}>
                <textarea id="applicationReason" rows={4} className={fieldClass} placeholder="Tell us your why." aria-invalid={!!errors.applicationReason} aria-describedby={errors.applicationReason ? "applicationReason-error" : undefined} {...register("applicationReason")} />
              </FormField>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField label="Investment Readiness" htmlFor="investmentReadiness" required error={errors.investmentReadiness?.message}>
                <select id="investmentReadiness" className={fieldClass} aria-invalid={!!errors.investmentReadiness} aria-describedby={errors.investmentReadiness ? "investmentReadiness-error" : undefined} {...register("investmentReadiness")} defaultValue="">
                  <option value="" disabled>Select readiness</option>
                  {investmentReadinessOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </FormField>
              <FormField label="Decision Timeline" htmlFor="decisionTimeline" required error={errors.decisionTimeline?.message}>
                <select id="decisionTimeline" className={fieldClass} aria-invalid={!!errors.decisionTimeline} aria-describedby={errors.decisionTimeline ? "decisionTimeline-error" : undefined} {...register("decisionTimeline")} defaultValue="">
                  <option value="" disabled>Select timeline</option>
                  {decisionTimelineOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </FormField>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-white">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-gold" aria-invalid={!!errors.confirmation} {...register("confirmation")} />
                  <span>
                    I confirm the information provided is accurate and I am
                    applying for {`Edition III`} of GOAT Mastermind.
                  </span>
                </label>
                {errors.confirmation ? (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.confirmation.message}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </FormStep>

        {status === "error" ? (
          <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            Something went wrong submitting your application. Please try again.
          </p>
        ) : null}

        <div className="mt-8 flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="ghost"
            onClick={back}
            disabled={step === 0 || status === "submitting"}
          >
            Back
          </Button>

          {isLast ? (
            <Button type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Submitting…" : "Submit Application"}
            </Button>
          ) : (
            <Button type="button" onClick={next}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
