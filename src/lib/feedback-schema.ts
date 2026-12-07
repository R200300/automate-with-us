import { z } from "zod";

export const feedbackSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  companyName: z.string().trim().max(120).optional(),
  country: z.string().trim().max(80).optional(),
  feedback: z.string().trim().min(10, "Please add at least 10 characters.").max(2000),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

export const emptyFeedback: FeedbackInput = {
  fullName: "",
  email: "",
  companyName: "",
  country: "",
  feedback: "",
};