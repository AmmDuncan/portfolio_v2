import { Seo } from "../components/Seo";
import { TAGLINE } from "../data/site";
import { HERO_COPY } from "../components/desk/deskContent";
import Image from "next/image";
import Hero from "../components/home/Hero";
import Projects from "../components/home/Projects/Projects";
import Books from "../components/home/Books";
import ToolsUsed from "../components/home/ToolsUsed/ToolsUsed";

export default function Home() {
  return (
    <div>
      <Seo
        title="Portfolio | Ammiel Yawson"
        description={`${TAGLINE}. ${HERO_COPY.intro}`}
        path="/classic"
        noindex
      />

      <Hero />
      <ToolsUsed />
      <Projects />
      <Books />
    </div>
  );
}
