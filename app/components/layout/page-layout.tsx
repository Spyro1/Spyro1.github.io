import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { MediaSidebar } from "./media-sidebar";

/** `hero` spans the full window width; `children` sit in the centred column. */
export function PageLayout({ hero, children }: { hero?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <MediaSidebar />
      <main className="flex-1">
        {hero}
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-32 px-4 py-24">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
