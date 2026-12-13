import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Head } from "vite-react-ssg";
import Folio from "@/components/hy/Folio";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  // Detect language from URL
  const isHe = location.pathname.startsWith("/he");

  return (
    <div className="theme-night dark relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background text-foreground" dir={isHe ? "rtl" : "ltr"} lang={isHe ? "he" : "en"}>
      <Head>
        <title>{isHe ? "הדף לא נמצא (404) | HY Law Offices" : "Page Not Found (404) | HY Law Offices"}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="grid-floor" />
      </div>
      <main className="relative px-6 text-center">
        <Folio compact className="mx-auto mb-4 w-[11rem]" />
        <p className="font-mono text-[0.75rem] tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-tight text-foreground">
          {isHe ? "הדף לא נמצא" : "Page not found"}
        </h1>
        <a href={isHe ? "/he" : "/en"} className="btn btn-primary mt-10">
          {isHe ? "חזרה לדף הבית" : "Return to Home"}
        </a>
      </main>
    </div>
  );
};

export default NotFound;
