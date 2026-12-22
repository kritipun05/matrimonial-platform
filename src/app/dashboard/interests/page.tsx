"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  X,
  MessageSquare,
  Users,
  Heart,
  Send,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { formatHeight, formatRelativeDate } from "@/lib/utils";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Tabs,
  VerifiedBadge,
} from "@/components/ui";

export default function InterestsPage() {
  const { interests, respondToInterest, withdrawInterest } = useApp();
  const [tab, setTab] = React.useState<"received" | "sent">("received");

  const received = interests.filter((i) => i.direction === "received");
  const sent = interests.filter((i) => i.direction === "sent");
  const activeList = tab === "received" ? received : sent;

  const statusBadge = (status: string) => {
    if (status === "accepted") return <Badge variant="success">Accepted</Badge>;
    if (status === "declined") return <Badge variant="error">Declined</Badge>;
    return <Badge variant="warning">Pending</Badge>;
  };

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 pb-0 overflow-hidden">
        <div className="pb-4 space-y-1">
          <h1 className="font-serif text-3xl font-semibold text-charcoal">
            Interests &amp; Introductions
          </h1>
          <p className="text-sm text-muted">
            Review polite expressions of interest from prospective matches and
            manage the introductions you have sent.
          </p>
        </div>

        <Tabs
          layoutId="interests-tabs"
          activeTab={tab}
          onChange={(id) => setTab(id as "received" | "sent")}
          tabs={[
            { id: "received", label: "Received Interests", count: received.length },
            { id: "sent", label: "Sent Interests", count: sent.length },
          ]}
        />
      </Card>

      {activeList.length === 0 ? (
        <EmptyState
          icon={
            tab === "received" ? (
              <Heart className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Send className="h-6 w-6" strokeWidth={1.5} />
            )
          }
          title={
            tab === "received"
              ? "No received interests yet"
              : "You have not sent any interests yet"
          }
          description={
            tab === "received"
              ? "Keeping your profile complete and verified encourages thoughtful introductions from compatible families."
              : "Explore curated verified profiles and send a warm, respectful interest to start a conversation."
          }
          action={
            <Link href="/search">
              <Button variant="primary">Browse Verified Profiles</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {activeList.map((item) => {
            const profile = profileService.getById(item.profileId);
            if (!profile) return null;

            return (
              <Card key={item.id} className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <Avatar
                      src={profile.photoUrl}
                      name={profile.name}
                      size="lg"
                      ring
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/profiles/${profile.id}`}
                          className="font-serif text-xl font-semibold text-charcoal hover:text-burgundy transition-colors"
                        >
                          {profile.name}, {profile.age}
                        </Link>
                        {profile.verified && <VerifiedBadge />}
                        {item.type === "express" && (
                          <Badge variant="gold">Express Note</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted">
                        {formatHeight(profile.heightCm)} &middot;{" "}
                        {profile.profession} &middot; {profile.location}
                      </p>
                      <p className="text-xs text-subtle">
                        {tab === "received" ? "Received" : "Sent"}{" "}
                        {formatRelativeDate(item.createdAt)}
                        {item.involveFamily && (
                          <span className="ml-2 inline-flex items-center gap-1 text-gold-dark font-medium">
                            <Users className="h-3 w-3" strokeWidth={1.7} />
                            Family-assisted
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {statusBadge(item.status)}
                  </div>
                </div>

                {item.note && (
                  <div className="rounded-xl bg-beige/65 border border-border px-4 py-3 text-sm text-charcoal/90 leading-relaxed italic font-[family-name:var(--font-cormorant)] text-[18px]">
                    &ldquo;{item.note}&rdquo;
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-border/80">
                  <Link href={`/profiles/${profile.id}`}>
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                  </Link>

                  {tab === "received" && item.status === "pending" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => respondToInterest(item.id, "declined")}
                      >
                        <X className="h-4 w-4" strokeWidth={1.7} />
                        Decline
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => respondToInterest(item.id, "accepted")}
                      >
                        <Check className="h-4 w-4" strokeWidth={1.9} />
                        Accept &amp; Connect
                      </Button>
                    </>
                  )}

                  {item.status === "accepted" && (
                    <Link href="/dashboard/messages">
                      <Button variant="primary" size="sm">
                        <MessageSquare className="h-4 w-4" strokeWidth={1.7} />
                        Message Privately
                      </Button>
                    </Link>
                  )}

                  {tab === "sent" && item.status === "pending" && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => withdrawInterest(item.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Withdraw
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
