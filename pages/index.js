import Head from "next/head";
import dynamic from "next/dynamic";
import { Instrument_Sans, JetBrains_Mono, Unbounded } from "next/font/google";

import { BLOG_URL, GITHUB_URL, SITE_URL, TAGLINE } from "../data/site";
import { Seo } from "../components/Seo";
import { HERO_COPY } from "../components/desk/deskContent";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap" });

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ammiel Yawson",
  url: SITE_URL,
  jobTitle: "Software engineer",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  sameAs: [GITHUB_URL, BLOG_URL],
};

const DeskJourney = dynamic(() => import("../components/desk/DeskJourney"), { ssr: false });

export default function Desk() {
  const fonts = {
    sans: instrumentSans.style.fontFamily,
    mono: jetbrains.style.fontFamily,
    display: unbounded.style.fontFamily,
  };
  const fontVars = { "--font-display": fonts.display, "--font-sans": fonts.sans, "--font-mono": fonts.mono };
  return (
    <div style={fontVars}>
      <Seo title="Ammiel Yawson · Software engineer" description={`${TAGLINE}. ${HERO_COPY.intro}`} path="/" />
      <Head>
        <meta name="theme-color" content="#07080a" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
      </Head>
      <DeskJourney fonts={fonts} />
    </div>
  );
}

Desk.bareLayout = true;
