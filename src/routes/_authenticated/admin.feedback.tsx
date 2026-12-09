import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listFeedbackSubmissions } from "@/lib/feedback.functions";

export const Route = createFileRoute("/_authenticated/admin/feedback")({
  head: () => ({
    meta: [
      { title: "Feedback Inbox | PYROTASK" },
      { name: "description", content: "Private feedback inbox for PYROTASK administrators." },
      { property: "og:title", content: "Feedback Inbox | PYROTASK" },
      { property: "og:description", content: "Review messages sent through the PYROTASK website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: FeedbackInboxPage,
});

function FeedbackInboxPage() {
  const getFeedback = useServerFn(listFeedbackSubmissions);
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: () => getFeedback(),
  });

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-12 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Feedback inbox</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Website messages, newest first.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/admin/leads">Lead inbox</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/admin/crm">CRM pipeline</Link>
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Loading feedback...
        </div>
      )}
      {error && (
        <p className="mt-8 text-sm text-destructive" role="alert">
          {error instanceof Error ? error.message : "Feedback could not be loaded."}
        </p>
      )}
      {!isLoading && !error && data?.length === 0 && (
        <div className="surface-card mt-8 p-8 text-center">
          <MessageSquareText className="mx-auto size-8 text-muted-foreground" />
          <p className="mt-3 font-semibold">No feedback yet</p>
          <p className="mt-1 text-sm text-muted-foreground">New website messages will appear here.</p>
        </div>
      )}
      <div className="mt-6 space-y-3">
        {(data ?? []).map((entry) => (
          <article key={entry.id} className="surface-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-semibold">{entry.full_name}</h2>
                <a className="text-sm text-primary underline" href={`mailto:${entry.email}`}>
                  {entry.email}
                </a>
              </div>
              <time className="text-xs text-muted-foreground" dateTime={entry.created_at}>
                {new Date(entry.created_at).toLocaleString()}
              </time>
            </div>
            {(entry.company_name || entry.country) && (
              <p className="mt-3 text-xs text-muted-foreground">
                {[entry.company_name, entry.country].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{entry.feedback}</p>
          </article>
        ))}
      </div>
    </section>
  );
}