import * as React from "react";
import { MessagesView } from "@/components/dashboard/MessagesView";
import { Skeleton } from "@/components/ui";

export default function DashboardMessagesPage() {
  return (
    <React.Suspense fallback={<Skeleton className="h-[520px] w-full rounded-2xl" />}>
      <MessagesView />
    </React.Suspense>
  );
}
