import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button, EmptyState } from "@/components/ui";

export default function NotFound() {
  return (
    <PageShell>
      <section className="container-luxury py-24 md:py-32 max-w-2xl">
        <EmptyState
          icon={<Compass className="h-7 w-7" strokeWidth={1.5} />}
          title="We could not find that page"
          description="The profile or page you were looking for may have been moved, set to private, or no longer exists."
          action={
            <>
              <Link href="/">
                <Button variant="primary">
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                  Return Home
                </Button>
              </Link>
              <Link href="/search">
                <Button variant="outline">Browse Profiles</Button>
              </Link>
            </>
          }
        />
      </section>
    </PageShell>
  );
}
