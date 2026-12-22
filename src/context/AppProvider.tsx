"use client";

import * as React from "react";
import { SITE_CONFIG } from "@/lib/config";
import {
  DEMO_USER,
  INITIAL_INTERESTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RECENT,
  INITIAL_SHORTLIST,
  INITIAL_THREADS,
} from "@/data/content";
import { profileService } from "@/lib/services/profileService";
import type {
  InterestRecord,
  InterestStatus,
  MessageThread,
  NotificationItem,
  ToastMessage,
  UserAccount,
} from "@/lib/types";
import { ToastViewport } from "@/components/ui/Toast";

interface PersistedState {
  interests: InterestRecord[];
  shortlistedIds: string[];
  recentlyViewedIds: string[];
  threads: MessageThread[];
  notifications: NotificationItem[];
}

interface AppContextValue {
  hydrated: boolean;
  // Auth
  user: UserAccount | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  loginDemo: () => void;
  registerUser: (
    account: Pick<
      UserAccount,
      "role" | "fullName" | "email" | "phone" | "dateOfBirth" | "gender"
    >
  ) => void;
  updateUser: (patch: Partial<UserAccount>) => void;
  logout: () => void;
  // Interests
  interests: InterestRecord[];
  sendInterest: (
    profileId: string,
    options?: { type?: "standard" | "express"; note?: string; involveFamily?: boolean }
  ) => void;
  respondToInterest: (interestId: string, status: Exclude<InterestStatus, "pending">) => void;
  withdrawInterest: (interestId: string) => void;
  getInterestForProfile: (profileId: string) => InterestRecord | undefined;
  // Shortlist
  shortlistedIds: string[];
  toggleShortlist: (profileId: string) => void;
  isShortlisted: (profileId: string) => boolean;
  // Recently viewed
  recentlyViewedIds: string[];
  recordProfileView: (profileId: string) => void;
  clearRecentlyViewed: () => void;
  // Messages
  threads: MessageThread[];
  sendMessage: (profileId: string, text: string) => void;
  markThreadRead: (threadId: string) => void;
  unreadMessageCount: number;
  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadNotificationCount: number;
  // Toasts
  showToast: (toast: Omit<ToastMessage, "id">) => void;
}

const AppContext = React.createContext<AppContextValue | null>(null);

const DEFAULT_PERSISTED: PersistedState = {
  interests: INITIAL_INTERESTS,
  shortlistedIds: INITIAL_SHORTLIST,
  recentlyViewedIds: INITIAL_RECENT,
  threads: INITIAL_THREADS,
  notifications: INITIAL_NOTIFICATIONS,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = React.useState(false);
  const [user, setUser] = React.useState<UserAccount | null>(null);
  const [state, setState] = React.useState<PersistedState>(DEFAULT_PERSISTED);
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  // Load persisted data after hydration
  React.useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(SITE_CONFIG.storageKeys.auth);
      if (savedAuth) {
        setUser(JSON.parse(savedAuth) as UserAccount);
      }
      const savedState = localStorage.getItem(SITE_CONFIG.storageKeys.state);
      if (savedState) {
        const parsed = JSON.parse(savedState) as Partial<PersistedState>;
        setState({
          interests: parsed.interests ?? INITIAL_INTERESTS,
          shortlistedIds: parsed.shortlistedIds ?? INITIAL_SHORTLIST,
          recentlyViewedIds: parsed.recentlyViewedIds ?? INITIAL_RECENT,
          threads: parsed.threads ?? INITIAL_THREADS,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
        });
      }
    } catch {
      // Ignore storage parsing errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist state mutations
  React.useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(SITE_CONFIG.storageKeys.auth, JSON.stringify(user));
      } else {
        localStorage.removeItem(SITE_CONFIG.storageKeys.auth);
      }
    } catch {
      // Ignore quota errors
    }
  }, [user, hydrated]);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SITE_CONFIG.storageKeys.state, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = React.useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const login = React.useCallback(
    (email: string) => {
      const loggedIn: UserAccount = {
        ...DEMO_USER,
        email: email.trim().toLowerCase(),
      };
      setUser(loggedIn);
      showToast({
        title: `Welcome back, ${loggedIn.fullName.split(" ")[0]}`,
        description: "Your personalized matches and messages are ready.",
        variant: "success",
      });
    },
    [showToast]
  );

  const loginDemo = React.useCallback(() => {
    setUser(DEMO_USER);
    showToast({
      title: `Signed in as ${DEMO_USER.fullName}`,
      description: "Exploring Aurelia with sample matches and interests.",
      variant: "success",
    });
  }, [showToast]);

  const registerUser = React.useCallback(
    (
      account: Pick<
        UserAccount,
        "role" | "fullName" | "email" | "phone" | "dateOfBirth" | "gender"
      >
    ) => {
      const created: UserAccount = {
        id: `user-${Date.now()}`,
        ...account,
        membershipTier: "free",
        verified: true,
        photoUrl: "",
        location: "",
        heightCm: account.gender === "bride" ? 165 : 178,
        maritalStatus: "Never Married",
        education: "",
        institution: "",
        profession: "",
        company: "",
        religion: "",
        community: "",
        showReligion: true,
        aboutMe: "",
        family: {},
        lifestyle: { languages: ["English"] },
        partnerPreferences: {
          ageRange: [24, 34],
          heightRangeCm: [155, 192],
        },
        photoPrivacy: "all",
        hideContactUntilAccepted: true,
      };
      setUser(created);
      showToast({
        title: "Welcome to Aurelia",
        description: "Your account is verified. Complete your profile to unlock better matches.",
        variant: "success",
      });
    },
    [showToast]
  );

  const updateUser = React.useCallback(
    (patch: Partial<UserAccount>) => {
      setUser((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          ...patch,
          family: patch.family ? { ...prev.family, ...patch.family } : prev.family,
          lifestyle: patch.lifestyle
            ? { ...prev.lifestyle, ...patch.lifestyle }
            : prev.lifestyle,
          partnerPreferences: patch.partnerPreferences
            ? { ...prev.partnerPreferences, ...patch.partnerPreferences }
            : prev.partnerPreferences,
        };
      });
      showToast({
        title: "Profile updated",
        description: "Your changes have been saved securely.",
        variant: "success",
      });
    },
    [showToast]
  );

  const logout = React.useCallback(() => {
    setUser(null);
    showToast({
      title: "Signed out gracefully",
      description: "We look forward to welcoming you back.",
      variant: "info",
    });
  }, [showToast]);

  const sendInterest = React.useCallback(
    (
      profileId: string,
      options?: { type?: "standard" | "express"; note?: string; involveFamily?: boolean }
    ) => {
      const profile = profileService.getById(profileId);
      const existing = state.interests.find(
        (i) => i.profileId === profileId && i.direction === "sent"
      );
      if (existing) {
        showToast({
          title: "Interest already sent",
          description: profile ? `You have already reached out to ${profile.name}.` : undefined,
          variant: "info",
        });
        return;
      }

      const record: InterestRecord = {
        id: `int-${Date.now()}`,
        profileId,
        direction: "sent",
        status: "pending",
        type: options?.type ?? "standard",
        note: options?.note,
        involveFamily: options?.involveFamily,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        interests: [record, ...prev.interests],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            type: "interest",
            title:
              record.type === "express"
                ? "Express Interest Delivered"
                : "Interest Sent",
            description: profile
              ? `Your ${record.type === "express" ? "personal introduction" : "interest"} was sent to ${profile.name}.`
              : "Your interest has been delivered.",
            timestamp: record.createdAt,
            read: false,
            href: "/dashboard/interests",
          },
          ...prev.notifications,
        ],
      }));

      showToast({
        title:
          record.type === "express"
            ? "Express interest sent"
            : "Interest sent politely",
        description: profile
          ? `${profile.name} will be notified discreetly.`
          : "Delivered securely.",
        variant: "success",
      });
    },
    [state.interests, showToast]
  );

  const respondToInterest = React.useCallback(
    (interestId: string, status: Exclude<InterestStatus, "pending">) => {
      setState((prev) => {
        const target = prev.interests.find((i) => i.id === interestId);
        const profile = target ? profileService.getById(target.profileId) : undefined;
        const nextInterests = prev.interests.map((i) =>
          i.id === interestId ? { ...i, status } : i
        );

        let nextThreads = prev.threads;
        if (
          status === "accepted" &&
          target &&
          !prev.threads.some((t) => t.profileId === target.profileId)
        ) {
          nextThreads = [
            {
              id: `thread-${Date.now()}`,
              profileId: target.profileId,
              lastMessageAt: new Date().toISOString(),
              unreadCount: 0,
              messages: [
                {
                  id: `msg-${Date.now()}`,
                  sender: "them",
                  text:
                    target.note ||
                    `Thank you for connecting! I am glad our families can begin a conversation.`,
                  timestamp: new Date().toISOString(),
                  read: true,
                },
              ],
            },
            ...prev.threads,
          ];
        }

        const nextNotifications: NotificationItem[] = [
          {
            id: `notif-${Date.now()}`,
            type: status === "accepted" ? "accepted" : "interest",
            title:
              status === "accepted" ? "Connection Accepted" : "Interest Declined",
            description: profile
              ? status === "accepted"
                ? `You can now exchange private messages with ${profile.name}.`
                : `You politely declined ${profile.name}'s interest.`
              : "Interest updated.",
            timestamp: new Date().toISOString(),
            read: false,
            href: status === "accepted" ? "/dashboard/messages" : "/dashboard/interests",
          },
          ...prev.notifications,
        ];

        return {
          ...prev,
          interests: nextInterests,
          threads: nextThreads,
          notifications: nextNotifications,
        };
      });

      showToast({
        title: status === "accepted" ? "Interest accepted" : "Interest declined",
        description:
          status === "accepted"
            ? "A private conversation thread is now open in Messages."
            : "Your response has been recorded privately.",
        variant: status === "accepted" ? "success" : "info",
      });
    },
    [showToast]
  );

  const withdrawInterest = React.useCallback(
    (interestId: string) => {
      setState((prev) => ({
        ...prev,
        interests: prev.interests.filter((i) => i.id !== interestId),
      }));
      showToast({
        title: "Interest withdrawn",
        variant: "info",
      });
    },
    [showToast]
  );

  const getInterestForProfile = React.useCallback(
    (profileId: string) =>
      state.interests.find((i) => i.profileId === profileId),
    [state.interests]
  );

  const toggleShortlist = React.useCallback(
    (profileId: string) => {
      const profile = profileService.getById(profileId);
      setState((prev) => {
        const exists = prev.shortlistedIds.includes(profileId);
        showToast({
          title: exists ? "Removed from shortlist" : "Added to shortlist",
          description: profile
            ? exists
              ? `${profile.name} was removed from your private shortlist.`
              : `${profile.name} is saved privately in your dashboard.`
            : undefined,
          variant: "info",
        });
        return {
          ...prev,
          shortlistedIds: exists
            ? prev.shortlistedIds.filter((id) => id !== profileId)
            : [profileId, ...prev.shortlistedIds],
        };
      });
    },
    [showToast]
  );

  const isShortlisted = React.useCallback(
    (profileId: string) => state.shortlistedIds.includes(profileId),
    [state.shortlistedIds]
  );

  const recordProfileView = React.useCallback((profileId: string) => {
    setState((prev) => {
      const next = [
        profileId,
        ...prev.recentlyViewedIds.filter((id) => id !== profileId),
      ].slice(0, 12);
      if (
        prev.recentlyViewedIds.length === next.length &&
        prev.recentlyViewedIds[0] === profileId
      ) {
        return prev;
      }
      return { ...prev, recentlyViewedIds: next };
    });
  }, []);

  const clearRecentlyViewed = React.useCallback(() => {
    setState((prev) => ({ ...prev, recentlyViewedIds: [] }));
    showToast({ title: "Viewing history cleared", variant: "info" });
  }, [showToast]);

  const sendMessage = React.useCallback((profileId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    setState((prev) => {
      const existing = prev.threads.find((t) => t.profileId === profileId);
      const message = {
        id: `m-${Date.now()}`,
        sender: "me" as const,
        text: trimmed,
        timestamp: now,
        read: true,
      };
      if (existing) {
        return {
          ...prev,
          threads: prev.threads
            .map((t) =>
              t.id === existing.id
                ? {
                    ...t,
                    lastMessageAt: now,
                    messages: [...t.messages, message],
                  }
                : t
            )
            .sort(
              (a, b) =>
                new Date(b.lastMessageAt).getTime() -
                new Date(a.lastMessageAt).getTime()
            ),
        };
      }
      return {
        ...prev,
        threads: [
          {
            id: `thread-${Date.now()}`,
            profileId,
            lastMessageAt: now,
            unreadCount: 0,
            messages: [message],
          },
          ...prev.threads,
        ],
      };
    });
  }, []);

  const markThreadRead = React.useCallback((threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unreadCount: 0,
              messages: t.messages.map((m) => ({ ...m, read: true })),
            }
          : t
      ),
    }));
  }, []);

  const markNotificationRead = React.useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = React.useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const unreadMessageCount = React.useMemo(
    () => state.threads.reduce((sum, t) => sum + t.unreadCount, 0),
    [state.threads]
  );

  const unreadNotificationCount = React.useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const value: AppContextValue = {
    hydrated,
    user,
    isAuthenticated: Boolean(user),
    login,
    loginDemo,
    registerUser,
    updateUser,
    logout,
    interests: state.interests,
    sendInterest,
    respondToInterest,
    withdrawInterest,
    getInterestForProfile,
    shortlistedIds: state.shortlistedIds,
    toggleShortlist,
    isShortlisted,
    recentlyViewedIds: state.recentlyViewedIds,
    recordProfileView,
    clearRecentlyViewed,
    threads: state.threads,
    sendMessage,
    markThreadRead,
    unreadMessageCount,
    notifications: state.notifications,
    markNotificationRead,
    markAllNotificationsRead,
    unreadNotificationCount,
    showToast,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
