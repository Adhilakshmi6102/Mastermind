import { z } from "zod";

export const applicationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z
    .string()
    .min(7, "Enter a valid phone number.")
    .regex(/^[+\d\s()-]+$/, "Enter a valid phone number."),
  instagramUrl: z.string().min(2, "Enter your Instagram profile or handle."),
  businessName: z.string().min(2, "Please enter your business name."),
  industry: z.string().min(1, "Please select your industry."),
  currentJobRole: z.string().min(2, "Please enter your current role."),
  monthlyRevenueRange: z.string().min(1, "Please select a revenue range."),
  authorityGoal: z.string().min(1, "Please select your primary authority goal."),
  biggestChallenge: z
    .string()
    .min(10, "Tell us a bit more (at least 10 characters)."),
  applicationReason: z
    .string()
    .min(10, "Tell us a bit more (at least 10 characters)."),
  investmentReadiness: z.string().min(1, "Please select an option."),
  decisionTimeline: z.string().min(1, "Please select a timeline."),
  confirmation: z
    .boolean()
    .refine((v) => v === true, "Please confirm before submitting."),

  // Optional tracking metadata (populated by frontend in Phase 10)
  source: z.string().max(50).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
