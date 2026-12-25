import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";
import { profile, about } from "@/lib/content";
import { Cursor } from "@/components/cursor";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TransitionProvider } from "@/components/transition";

export const metadata: Metadata = {
  title: { default: `${profile.fullName} — ${profile.title}`, template: `%s — ${profile.fullName}` },
  description: about,
};
export const viewport: Viewport = { themeColor: "#000000" };

const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <SmoothScroll />
        <Cursor />
        <TransitionProvider>
          <Header />
          <div id="content">
            <main>{children}</main>
            <Footer />
          </div>
        </TransitionProvider>
      </body>
    </html>
  );
}
