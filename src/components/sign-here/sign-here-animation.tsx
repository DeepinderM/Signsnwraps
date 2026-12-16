"use client";

import { useEffect, useRef } from "react";

const ANIMATIONS = {
  /** A signature drawn across a sign board, then a glow and sparkles; loops. */
  signature: { path: "/media/lottie/sign-here-signature.json", loop: true, stillFrame: 80, label: "Animation: a signature being written on a sign", full: false },
  /**
   * "You're in!" by Alex Bradt on LottieFiles (lottiefiles.com/free-animation/youre-in-GUpv2WE1AX), free under the
   * Lottie Simple License; self-hosted. Uses masks and effects, so it needs the full SVG player. Plays once.
   */
  "youre-in": { path: "/media/lottie/sign-here-youre-in-lottiefiles.json", loop: false, stillFrame: 120, label: "Animation: You're in!", full: true, crop: true },
};

/**
 * Sign Here animations (Lottie; our own files in public/media/lottie). The player loads only when the animation scrolls
 * into view; with reduced motion it shows a still frame.
 */
export function SignHereAnimation({ name = "signature", className = "" }: { name?: keyof typeof ANIMATIONS; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const config = ANIMATIONS[name];

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // The light player covers our own files; files with masks/effects need the full SVG player.
      void (config.full ? import("lottie-web/build/player/lottie_svg") : import("lottie-web/build/player/lottie_light")).then(({ default: lottie }) => {
        if (cancelled) return;
        // The light and full players each number their SVG masks from 1: separate prefixes stop two animations on one page
        // sharing mask IDs (which hid the "You're in!" animation).
        lottie.setIDPrefix(config.full ? "lottie-full-" : "lottie-light-");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const animation = lottie.loadAnimation({ container: element, renderer: "svg", loop: config.loop && !still, autoplay: !still, path: config.path, rendererSettings: { preserveAspectRatio: "crop" in config ? "xMidYMid slice" : "xMidYMid meet" } });
        if (still) animation.addEventListener("DOMLoaded", () => animation.goToAndStop(config.stillFrame, true));
        destroy = () => animation.destroy();
      });
    }, { rootMargin: "200px 0px" });
    observer.observe(element);
    return () => { cancelled = true; observer.disconnect(); destroy?.(); };
  }, [config]);

  return <div ref={box} className={`sh-lottie sh-lottie-${name} ${className}`.trim()} role="img" aria-label={config.label} />;
}
