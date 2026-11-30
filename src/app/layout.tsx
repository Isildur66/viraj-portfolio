import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { site } from "@/content/site";
import { GA_ENABLED, GA_ID } from "@/lib/ga";
import { ConsentBanner } from "@/components/ui/ConsentBanner";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", weight: ["500", "700"], preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: "400", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e14" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fa" },
  ],
};

// Runs before paint: theme, loader-once-per-session, JS flag, Consent Mode v2 defaults.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');
try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.setAttribute('data-theme',t)}catch(e){}
try{if(sessionStorage.getItem('vl-seen')){d.classList.add('seen')}else{sessionStorage.setItem('vl-seen','1')}}catch(e){d.classList.add('seen')}
window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
var c='denied';try{if(localStorage.getItem('analytics-consent')==='granted')c='granted'}catch(e){}
window.gtag('consent','default',{analytics_storage:c,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.seo.jobTitle,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: site.seo.worksFor },
  alumniOf: { "@type": "CollegeOrUniversity", name: site.seo.alumniOf },
  knowsAbout: ["Product management", "Fintech", "Accounts payable automation", "Generative AI", "Machine learning"],
  sameAs: [site.linkedin, site.research.url, site.beyond.chess.profileUrl].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${serif.variable} ${inter.variable} ${mono.variable} ${grotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <ConsentBanner />
      </body>
      {GA_ENABLED && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
