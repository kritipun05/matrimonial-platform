import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({
  children,
  transparentNav = false,
  className = "",
}: {
  children: React.ReactNode;
  transparentNav?: boolean;
  className?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar transparentOverHero={transparentNav} />
      <main className={`flex-1 ${transparentNav ? "" : "pt-[76px]"} ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
