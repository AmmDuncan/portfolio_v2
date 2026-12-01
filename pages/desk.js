import Head from "next/head";
import dynamic from "next/dynamic";
import { Instrument_Sans, JetBrains_Mono, Unbounded } from "next/font/google";

import { TAGLINE } from "../data/site";
import { HERO_COPY } from "../components/desk/deskContent";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap" });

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
      <Head>
        <title>Ammiel Yawson · Software engineer</title>
        <meta name="description" content={`${TAGLINE}. ${HERO_COPY.intro}`} />
        <meta name="theme-color" content="#07080a" />
      </Head>
      <DeskJourney fonts={fonts} />
    </div>
  );
}

Desk.bareLayout = true;
