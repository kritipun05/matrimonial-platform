"use client";

import * as React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Database,
  CreditCard,
  Mail,
  Flag,
  Check,
  X,
  RefreshCw,
  ArrowRight,
  Lock,
  MessageSquare,
} from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import { Badge, Button, Card, EmptyState, Skeleton, Tabs } from "@/components/ui";

interface AdminPayload {
  backend: {
    mode: "preview" | "production";
    supabaseConfigured: boolean;
    stripeConfigured: boolean;
    emailConfigured: boolean;
  };
  metrics: {
    totalProfiles: number;
    verifiedProfiles: number;
    pendingVerifications: number;
    openReports: number;
    newInquiries: number;
    activeInterests: number;
  };
  verifications: {
    id: string;
    profileId: string;
    memberName: string;
    documentType: string;
    submittedAt: string;
    status: "pending" | "approved" | "rejected";
    reviewerNotes?: string;
  }[];
  reports: {
    id: string;
    profileId: string;
    reason: string;
    details?: string;
    status: "open" | "reviewing" | "resolved" | "dismissed";
    createdAt: string;
  }[];
  inquiries: {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: "new" | "responded";
    createdAt: string;
  }[];
}

export function AdminConsole() {
  const { showToast } = useApp();
  const [data, setData] = React.useState<AdminPayload | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState<"verifications" | "reports" | "inquiries">(
    "verifications"
  );

  const loadOverview = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load overview");
      const json = (await res.json()) as AdminPayload;
      setData(json);
    } catch {
      showToast({
        title: "Unable to load moderation data",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  React.useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const mutate = async (payload: Record<string, unknown>, successMsg: string) => {
    try {
      const res = await fetch("/api/admin/overview", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Update failed");
      showToast({ title: successMsg, variant: "success" });
      await loadOverview();
    } catch {
      showToast({ title: "Action could not be saved", variant: "error" });
    }
  };

  if (loading && !data) {
    return (
      <div className="container-luxury py-12 space-y-6">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bg-beige/35 min-h-[82vh] py-10 md:py-12">
      <div className="container-luxury space-y-7">
        {/* Header */}
        <Card variant="luxury" className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="burgundy">
                <Lock className="h-3 w-3" strokeWidth={1.7} />
                Trust &amp; Safety Console
              </Badge>
              <Badge
                variant={data.backend.mode === "production" ? "success" : "gold"}
              >
                Mode: {data.backend.mode === "production" ? "Production" : "Preview / Demo"}
              </Badge>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Operations &amp; Verification
            </h1>
            <p className="text-sm text-muted max-w-2xl">
              Review pending identity checks, discreetly triage member reports,
              respond to concierge inquiries, and verify live backend readiness.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={loadOverview} isLoading={loading}>
            <RefreshCw className="h-4 w-4" strokeWidth={1.6} />
            Refresh
          </Button>
        </Card>

        {/* Backend Readiness Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Database & Auth (Supabase)",
              ready: data.backend.supabaseConfigured,
              icon: Database,
              fallback: "In-memory preview store",
            },
            {
              label: "Payments (Stripe)",
              ready: data.backend.stripeConfigured,
              icon: CreditCard,
              fallback: "Demo checkout active",
            },
            {
              label: "Email Alerts (Resend)",
              ready: data.backend.emailConfigured,
              icon: Mail,
              fallback: "Awaiting RESEND_API_KEY",
            },
          ].map((svc) => {
            const Icon = svc.icon;
            return (
              <Card key={svc.label} className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-beige border border-border text-burgundy">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">
                      {svc.label}
                    </p>
                    <p className="text-xs text-muted truncate">
                      {svc.ready ? "Connected via env vars" : svc.fallback}
                    </p>
                  </div>
                </div>
                <Badge variant={svc.ready ? "success" : "warning"}>
                  {svc.ready ? "Live" : "Preview"}
                </Badge>
              </Card>
            );
          })}
        </div>

        {/* KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Verified Profiles", value: `${data.metrics.verifiedProfiles}/${data.metrics.totalProfiles}` },
            { label: "Pending Verifications", value: data.metrics.pendingVerifications },
            { label: "Open Reports", value: data.metrics.openReports },
            { label: "New Concierge Inquiries", value: data.metrics.newInquiries },
          ].map((kpi) => (
            <Card key={kpi.label} className="p-5 space-y-1">
              <p className="font-serif text-3xl font-semibold text-burgundy tabular-nums">
                {kpi.value}
              </p>
              <p className="text-xs sm:text-sm text-muted">{kpi.label}</p>
            </Card>
          ))}
        </div>

        {/* Moderation Queues */}
        <Card className="overflow-hidden">
          <div className="px-6 pt-5">
            <Tabs
              layoutId="admin-tabs"
              activeTab={tab}
              onChange={(id) => setTab(id as typeof tab)}
              tabs={[
                {
                  id: "verifications",
                  label: "Verification Queue",
                  count: data.metrics.pendingVerifications,
                },
                {
                  id: "reports",
                  label: "Safety Reports",
                  count: data.metrics.openReports,
                },
                {
                  id: "inquiries",
                  label: "Concierge Inquiries",
                  count: data.metrics.newInquiries,
                },
              ]}
            />
          </div>

          <div className="p-6 space-y-4">
            {tab === "verifications" &&
              (data.verifications.length === 0 ? (
                <EmptyState
                  icon={<ShieldCheck className="h-6 w-6" />}
                  title="No verification requests"
                  description="All member identity checks are up to date."
                />
              ) : (
                data.verifications.map((ver) => (
                  <div
                    key={ver.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border bg-ivory p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/profiles/${ver.profileId}`}
                          className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy"
                        >
                          {ver.memberName}
                        </Link>
                        <Badge
                          variant={
                            ver.status === "approved"
                              ? "success"
                              : ver.status === "rejected"
                              ? "error"
                              : "warning"
                          }
                        >
                          {ver.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted">
                        {ver.documentType} &middot; Submitted{" "}
                        {formatRelativeDate(ver.submittedAt)}
                      </p>
                      {ver.reviewerNotes && (
                        <p className="text-xs text-charcoal/80 italic">
                          Note: {ver.reviewerNotes}
                        </p>
                      )}
                    </div>

                    {ver.status === "pending" && (
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            mutate(
                              {
                                entity: "verification",
                                id: ver.id,
                                status: "rejected",
                                reviewerNotes: "Requested clearer document scan.",
                              },
                              "Verification rejected"
                            )
                          }
                        >
                          <X className="h-4 w-4" strokeWidth={1.7} />
                          Reject
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            mutate(
                              {
                                entity: "verification",
                                id: ver.id,
                                status: "approved",
                                reviewerNotes: "Verified by Trust & Safety team.",
                              },
                              "Verification approved"
                            )
                          }
                        >
                          <Check className="h-4 w-4" strokeWidth={1.9} />
                          Approve Seal
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              ))}

            {tab === "reports" &&
              (data.reports.length === 0 ? (
                <EmptyState
                  icon={<Flag className="h-6 w-6" />}
                  title="No safety reports"
                  description="Community reports will appear here for discreet review."
                />
              ) : (
                data.reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border bg-ivory p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg font-semibold text-charcoal">
                          {rep.reason}
                        </span>
                        <Badge
                          variant={
                            rep.status === "resolved"
                              ? "success"
                              : rep.status === "dismissed"
                              ? "outline"
                              : "warning"
                          }
                        >
                          {rep.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted">
                        Profile:{" "}
                        <Link
                          href={`/profiles/${rep.profileId}`}
                          className="text-burgundy underline underline-offset-2"
                        >
                          {rep.profileId}
                        </Link>{" "}
                        &middot; {formatRelativeDate(rep.createdAt)}
                      </p>
                      {rep.details && (
                        <p className="text-sm text-charcoal/80">{rep.details}</p>
                      )}
                    </div>

                    {rep.status === "open" && (
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            mutate(
                              {
                                entity: "report",
                                id: rep.id,
                                status: "dismissed",
                              },
                              "Report dismissed"
                            )
                          }
                        >
                          Dismiss
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            mutate(
                              {
                                entity: "report",
                                id: rep.id,
                                status: "resolved",
                              },
                              "Report marked resolved"
                            )
                          }
                        >
                          Resolve
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              ))}

            {tab === "inquiries" &&
              (data.inquiries.length === 0 ? (
                <EmptyState
                  icon={<MessageSquare className="h-6 w-6" />}
                  title="No concierge inquiries"
                  description="Messages sent via /contact appear here live."
                />
              ) : (
                data.inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 rounded-xl border border-border bg-ivory p-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg font-semibold text-charcoal">
                          {inq.subject}
                        </span>
                        <Badge
                          variant={inq.status === "responded" ? "success" : "burgundy"}
                        >
                          {inq.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted">
                        From <strong>{inq.name}</strong> ({inq.email}) &middot;{" "}
                        {formatRelativeDate(inq.createdAt)}
                      </p>
                      <p className="text-sm text-charcoal/85 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>

                    {inq.status === "new" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="shrink-0"
                        onClick={() =>
                          mutate(
                            {
                              entity: "inquiry",
                              id: inq.id,
                              status: "responded",
                            },
                            "Marked as responded"
                          )
                        }
                      >
                        Mark Responded
                      </Button>
                    )}
                  </div>
                ))
              ))}
          </div>
        </Card>

        <div className="rounded-2xl bg-burgundy text-ivory p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-light font-semibold">
              Launch Readiness
            </p>
            <p className="text-sm text-ivory/90">
              Review <code>BACKEND_SETUP.md</code> and{" "}
              <code>supabase/schema.sql</code> to connect live PostgreSQL,
              private photo buckets, and Stripe webhooks.
            </p>
          </div>
          <Link href="/api/health" target="_blank" className="shrink-0">
            <Button variant="gold" size="sm">
              Inspect /api/health
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
