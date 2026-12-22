import * as React from "react";
import { EditProfileView } from "@/components/dashboard/EditProfileView";
import { Skeleton } from "@/components/ui";

export default function EditProfilePage() {
  return (
    <React.Suspense fallback={<Skeleton className="h-[520px] w-full rounded-2xl" />}>
      <EditProfileView />
    </React.Suspense>
  );
}
