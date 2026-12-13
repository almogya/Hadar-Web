import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Head } from "vite-react-ssg";
import Folio from "@/components/hy/Folio";

const LanguageSelector = () => {
  const navigate = useNavigate();

  // Restore saved language preference
  useEffect(() => {
    const saved = localStorage.getItem("hy-lang");
    if (saved === "en" || saved === "he") {
      navigate(`/${saved}`, { replace: true });
    }
  }, [navigate]);

  const choose = (lang: "en" | "he") => {
    localStorage.setItem("hy-lang", lang);
  };

  return (
    <div className="theme-night dark relative min-h-[100svh] overflow-hidden bg-background text-foreground flex flex-col">
      <Head>
        <title>HY Law Offices — Hadar Yatzkan | IP, Internet & Defamation Law, Israel</title>
        <meta name="description" content="HY Law Offices — Adv. Hadar Yatzkan. Boutique intellectual property, internet, defamation, and technology law firm in Givatayim, Israel. Choose your language." />
        <link rel="canonical" href="https://ai-lawyer.co.il/" />
        <link rel="alternate" hrefLang="he" href="https://ai-lawyer.co.il/he" />
        <link rel="alternate" hrefLang="en" href="https://ai-lawyer.co.il/en" />
        <link rel="alternate" hrefLang="x-default" href="https://ai-lawyer.co.il/" />
      </Head>

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{ background: "radial-gradient(55% 55% at 50% 35%, hsl(var(--signal) / 0.08), transparent 70%)" }} />
        <div className="grid-floor" />
      </div>

      <main className="relative flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <Folio compact className="w-[13rem] sm:w-[15rem] mb-6 enter" />

        <h1 className="enter" style={{ ["--d" as string]: 1 }}>
          <span className="block font-display text-[clamp(2.4rem,6vw,3.6rem)] leading-none text-foreground" lang="en">
            HY Law Offices
          </span>
          <span className="mt-3 block font-mono text-[0.72rem] uppercase tracking-[0.22em] text-muted-foreground" lang="en">
            Hadar Yatzkan, Adv.
          </span>
        </h1>

        <div className="mt-8 flex flex-col items-center gap-1.5 enter" style={{ ["--d" as string]: 2 }}>
          <p className="text-[0.85rem] tracking-[0.08em] text-silver" lang="en">
            Intellectual Property <span className="text-accent">·</span> Internet <span className="text-accent">·</span> Defamation
          </p>
          <p className="text-[0.85rem] text-muted-foreground" dir="rtl" lang="he">
            קניין רוחני <span className="text-accent">·</span> אינטרנט <span className="text-accent">·</span> לשון הרע
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-3 w-full max-w-sm sm:max-w-none sm:w-auto enter" style={{ ["--d" as string]: 3 }}>
          <Link to="/he" onClick={() => choose("he")} className="btn btn-primary min-w-[11rem]" dir="rtl" lang="he">
            עברית
          </Link>
          <Link to="/en" onClick={() => choose("en")} className="btn btn-ghost min-w-[11rem]" lang="en">
            English
          </Link>
        </div>
      </main>

      <footer className="relative pb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 text-[0.72rem] text-muted-foreground">
        <Link to="/en/privacy-policy" className="hover:text-foreground transition-colors">
          Privacy Policy
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/he/disclaimer" className="hover:text-foreground transition-colors" dir="rtl" lang="he">
          הבהרה משפטית
        </Link>
        <span aria-hidden="true">·</span>
        <span>© {new Date().getFullYear()} HY Law Offices</span>
      </footer>
    </div>
  );
};

export default LanguageSelector;
