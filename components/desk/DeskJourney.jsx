import React from "react";
import { createPortal } from "react-dom";

import { TAGLINE } from "../../data/site";
import { DeskJourney as DeskMath } from "../../domains/DeskJourney";
import { HERO_COPY, NDA_COPY, SECTIONS, WORK_COPY } from "./deskContent";
import { FallbackRows } from "./FallbackRows";
import { LockScreen } from "./LockScreen";
import { ScreenUI } from "./ScreenUI";
import "./Card.styles";
import { Screen } from "./Fallback.styles";
import "./Nav.styles";
import { CssHost, DeskPageBackground, Hero, HoverTag, Root, Section, Stage } from "./DeskJourney.styles";
import { DeskCards } from "./DeskCards";
import { DeskNav } from "./DeskNav";
import { useDeskJourney, useJourneyRefs } from "./useDeskJourney";

/** The desk journey page: a 3D desk the camera travels across as you scroll, with a plain list as the fallback. */
export default function DeskJourney({ fonts }) {
  const refs = useJourneyRefs();
  const [screenEls] = React.useState(() => ({
    work: document.createElement("div"),
    nda: document.createElement("div"),
  }));
  const { status, loadProgress, flyTo } = useDeskJourney({ fonts, refs, screenEls });
  const { sections: sectionRefs, cards: cardRefs, scrollers: scrollerRefs } = refs;
  const unavailable = status === "unavailable";
  useLinkedSection(status, flyTo, sectionRefs);

  return (
    <Root ref={refs.root} data-no-webgl={unavailable || undefined}>
      <DeskPageBackground />
      <CssHost ref={refs.cssHost} />
      <Stage ref={refs.canvas} aria-hidden="true" />
      {!unavailable && createPortal(<ScreenUI {...WORK_COPY} scrollerRef={scrollerRefs.work} />, screenEls.work)}
      {!unavailable && createPortal(<LockScreen {...NDA_COPY} scrollerRef={scrollerRefs.nda} />, screenEls.nda)}
      <HoverTag ref={refs.hoverTag} hidden aria-hidden="true" />
      <DeskNav onJump={flyTo} />
      <main id="top">
        <Section $vh={160}>
          <Hero ref={refs.hero}>
            <span className="label">{TAGLINE}</span>
            <h1>{HERO_COPY.title}</h1>
            <p>{HERO_COPY.intro}</p>
            <span className="cue" data-loading={status === "loading" || undefined}>
              {unavailable && HERO_COPY.unavailable}
              {status === "loading" && (
                <>
                  {HERO_COPY.loading} <span aria-hidden="true">{Math.round(loadProgress * 100)}%</span>
                  <span className="bar" style={{ "--loaded": loadProgress }} aria-hidden="true" />
                </>
              )}
              {status === "ready" && HERO_COPY.ready}
            </span>
          </Hero>
        </Section>

        <Section ref={sectionRefs.work} id="work">
          <Screen className="fallback">
            <span className="label">{WORK_COPY.label}</span>
            <h2>{WORK_COPY.title}</h2>
            <p className="intro">{WORK_COPY.intro}</p>
            <FallbackRows items={WORK_COPY.items} />
          </Screen>
        </Section>

        <Section $vh={140} />

        <Section ref={sectionRefs.nda} id="nda">
          <Screen className="fallback">
            <span className="label">{NDA_COPY.label}</span>
            <h2>{NDA_COPY.title}</h2>
            <p className="intro">{NDA_COPY.intro}</p>
            <p className="note">{NDA_COPY.stack.join(" · ")}</p>
          </Screen>
        </Section>

        <DeskCards sectionRefs={sectionRefs} cardRefs={cardRefs} heightRef={refs.height} />
      </main>
    </Root>
  );
}

const SECTION_KEYS = SECTIONS.map(({ key }) => key);
// The desk can still be measuring when it first reports ready, so the first jump may land short: re-check and retry.
const RECHECK_MS = [900, 2200, 4000];
const USER_INPUT = ["wheel", "touchstart", "keydown", "pointerdown"];

/** Once the desk is ready (or has fallen back to the list), flies to a section a shared link asks for, e.g. ?contact. */
function useLinkedSection(status, flyTo, sectionRefs) {
  const hasJumped = React.useRef(false);
  React.useEffect(() => {
    if (status === "loading" || hasJumped.current) return undefined;
    hasJumped.current = true;
    const key = DeskMath.sectionFromLink(window.location.search, window.location.hash, SECTION_KEYS);
    if (!key) return undefined;
    flyTo(key);
    const isInView = () => {
      const box = sectionRefs[key]?.current?.getBoundingClientRect();
      return Boolean(box) && box.top < window.innerHeight * 0.5 && box.bottom > 0;
    };
    const timers = RECHECK_MS.map((ms) => setTimeout(() => !isInView() && flyTo(key), ms));
    const stop = () => {
      timers.forEach(clearTimeout);
      USER_INPUT.forEach((type) => window.removeEventListener(type, stop));
    };
    USER_INPUT.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return stop;
  }, [status, flyTo, sectionRefs]);
}
