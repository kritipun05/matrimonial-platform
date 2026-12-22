"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Bell,
  MessageSquare,
  CheckCheck,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { cn, formatRelativeDate } from "@/lib/utils";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Tabs,
} from "@/components/ui";

const ICEBREAKERS = [
  "Thank you for connecting! How has your week been?",
  "Would you like to schedule a quiet video call this weekend?",
  "Our families would love to say hello whenever you feel comfortable.",
];

export function MessagesView() {
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "notifications" ? "notifications" : "messages";

  const {
    threads,
    sendMessage,
    markThreadRead,
    unreadMessageCount,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    unreadNotificationCount,
  } = useApp();

  const [tab, setTab] = React.useState<"messages" | "notifications">(initialTab);
  const [selectedThreadId, setSelectedThreadId] = React.useState<string | null>(
    threads[0]?.id ?? null
  );
  const [mobileShowThread, setMobileShowThread] = React.useState(false);
  const [composer, setComposer] = React.useState("");

  React.useEffect(() => {
    if (searchParams.get("tab") === "notifications") {
      setTab("notifications");
    }
  }, [searchParams]);

  const activeThread = threads.find((t) => t.id === selectedThreadId) ?? threads[0];
  const activeProfile = activeThread
    ? profileService.getById(activeThread.profileId)
    : undefined;

  const handleSelectThread = (threadId: string) => {
    setSelectedThreadId(threadId);
    setMobileShowThread(true);
    markThreadRead(threadId);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !composer.trim()) return;
    sendMessage(activeThread.profileId, composer);
    setComposer("");
  };

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 pb-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="space-y-1">
            <h1 className="font-serif text-3xl font-semibold text-charcoal">
              Messages &amp; Notifications
            </h1>
            <p className="text-sm text-muted">
              Private conversations with accepted matches and quiet activity
              alerts.
            </p>
          </div>
          {tab === "notifications" && unreadNotificationCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllNotificationsRead}
            >
              <CheckCheck className="h-4 w-4" strokeWidth={1.7} />
              Mark all read
            </Button>
          )}
        </div>

        <Tabs
          layoutId="inbox-tabs"
          activeTab={tab}
          onChange={(id) => setTab(id as "messages" | "notifications")}
          tabs={[
            { id: "messages", label: "Conversations", count: unreadMessageCount },
            {
              id: "notifications",
              label: "Notifications",
              count: unreadNotificationCount,
            },
          ]}
        />
      </Card>

      {tab === "messages" ? (
        threads.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="h-6 w-6" strokeWidth={1.5} />}
            title="No conversations yet"
            description="Private messaging opens automatically once you and another member mutually accept an interest."
            action={
              <Link href="/dashboard/interests">
                <Button variant="primary">Review Interests</Button>
              </Link>
            }
          />
        ) : (
          <Card className="overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
            {/* Conversation List */}
            <div
              className={cn(
                "md:col-span-4 border-b md:border-b-0 md:border-r border-border bg-ivory",
                mobileShowThread && "hidden md:block"
              )}
            >
              <div className="p-3 border-b border-border text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                Accepted Connections
              </div>
              <ul className="divide-y divide-border/70">
                {threads.map((thread) => {
                  const profile = profileService.getById(thread.profileId);
                  if (!profile) return null;
                  const lastMsg = thread.messages[thread.messages.length - 1];
                  const active = activeThread?.id === thread.id;

                  return (
                    <li key={thread.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectThread(thread.id)}
                        className={cn(
                          "flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer",
                          active
                            ? "bg-burgundy-soft/65 border-l-2 border-l-burgundy"
                            : "hover:bg-beige/55"
                        )}
                      >
                        <Avatar
                          src={profile.photoUrl}
                          name={profile.name}
                          size="md"
                          ring={active}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-serif text-[16px] font-semibold text-charcoal truncate">
                              {profile.name}
                            </p>
                            <span className="text-[11px] text-subtle whitespace-nowrap">
                              {formatRelativeDate(thread.lastMessageAt)}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2">
                            <p className="text-xs text-muted truncate">
                              {lastMsg?.text}
                            </p>
                            {thread.unreadCount > 0 && (
                              <span className="rounded-full bg-burgundy px-1.5 py-0.5 text-[10px] font-semibold text-ivory tabular-nums">
                                {thread.unreadCount}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Active Thread */}
            <div
              className={cn(
                "md:col-span-8 flex flex-col bg-surface",
                !mobileShowThread && "hidden md:flex"
              )}
            >
              {activeThread && activeProfile ? (
                <>
                  {/* Thread Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 bg-ivory">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => setMobileShowThread(false)}
                        className="md:hidden rounded-lg p-1.5 text-muted hover:bg-beige cursor-pointer"
                        aria-label="Back to conversations"
                      >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
                      </button>
                      <Avatar
                        src={activeProfile.photoUrl}
                        name={activeProfile.name}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/profiles/${activeProfile.id}`}
                          className="font-serif text-lg font-semibold text-charcoal hover:text-burgundy truncate block"
                        >
                          {activeProfile.name}
                        </Link>
                        <p className="text-[11px] text-muted truncate">
                          {activeProfile.profession} &middot; {activeProfile.location}
                        </p>
                      </div>
                    </div>
                    <Badge variant="success" className="hidden sm:inline-flex">
                      <ShieldCheck className="h-3 w-3" strokeWidth={1.8} />
                      Private
                    </Badge>
                  </div>

                  {/* Messages Feed */}
                  <div className="flex-1 space-y-4 overflow-y-auto p-5 max-h-[380px]">
                    {activeThread.messages.map((msg) => {
                      const isMe = msg.sender === "me";
                      return (
                        <div
                          key={msg.id}
                          className={cn(
                            "flex flex-col max-w-[82%]",
                            isMe ? "ml-auto items-end" : "mr-auto items-start"
                          )}
                        >
                          <div
                            className={cn(
                              "rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm",
                              isMe
                                ? "bg-burgundy text-ivory rounded-br-sm"
                                : "bg-beige text-charcoal border border-border rounded-bl-sm"
                            )}
                          >
                            {msg.text}
                          </div>
                          <span className="mt-1 text-[10.5px] text-subtle px-1">
                            {formatRelativeDate(msg.timestamp)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Polite Icebreakers */}
                  <div className="px-5 py-2 flex gap-2 overflow-x-auto border-t border-border/60 bg-ivory/60">
                    {ICEBREAKERS.map((ice) => (
                      <button
                        key={ice}
                        type="button"
                        onClick={() => setComposer(ice)}
                        className="whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-[11px] text-muted hover:border-gold hover:text-burgundy transition-colors cursor-pointer"
                      >
                        {ice}
                      </button>
                    ))}
                  </div>

                  {/* Composer */}
                  <form
                    onSubmit={handleSend}
                    className="flex items-center gap-2.5 border-t border-border p-4 bg-ivory"
                  >
                    <input
                      type="text"
                      value={composer}
                      onChange={(e) => setComposer(e.target.value)}
                      placeholder={`Write a warm message to ${activeProfile.name.split(" ")[0]}…`}
                      aria-label="Message text"
                      className="h-11 flex-1 rounded-xl border border-border-strong bg-surface px-4 text-sm text-charcoal placeholder:text-subtle focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/12"
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={!composer.trim()}
                    >
                      <Send className="h-4 w-4" strokeWidth={1.7} />
                      <span className="hidden sm:inline">Send</span>
                    </Button>
                  </form>
                </>
              ) : null}
            </div>
          </Card>
        )
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" strokeWidth={1.5} />}
          title="You are all caught up"
          description="New interests, acceptances, and verification updates will appear here quietly."
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={cn(
                "p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer",
                !notif.read && "border-gold/70 bg-gold-soft/25"
              )}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  {!notif.read && (
                    <span className="h-2 w-2 rounded-full bg-burgundy shrink-0" />
                  )}
                  <h3 className="font-serif text-lg font-semibold text-charcoal">
                    {notif.title}
                  </h3>
                </div>
                <p className="text-sm text-muted leading-snug">
                  {notif.description}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-subtle">
                  {formatRelativeDate(notif.timestamp)}
                </span>
                {notif.href && (
                  <Link href={notif.href}>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
