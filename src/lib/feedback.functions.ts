import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { feedbackSchema, type FeedbackInput } from "./feedback-schema";

export type FeedbackSubmission = {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  country: string | null;
  feedback: string;
  source: string;
  created_at: string;
};

export const submitFeedback = createServerFn({ method: "POST" })
  .inputValidator((data: FeedbackInput) => feedbackSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error } = await supabaseAdmin
      .from("feedback_submissions")
      .insert({
        full_name: data.fullName,
        email: data.email,
        company_name: data.companyName || null,
        country: data.country || null,
        feedback: data.feedback,
        source: "Website contact form",
      })
      .select("id")
      .single();

    if (error || !saved) {
      console.error("[feedback] save failed", error);
      throw new Error("We couldn't save your feedback. Please try again.");
    }

    return { ok: true, feedbackId: saved.id };
  });

export const listFeedbackSubmissions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !isAdmin) throw new Error("Only administrators can view feedback.");

    const { data, error } = await context.supabase
      .from("feedback_submissions")
      .select("id, full_name, email, company_name, country, feedback, source, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error("Feedback could not be loaded.");

    return (data ?? []) as FeedbackSubmission[];
  });