"use client";

import { useEffect, useRef, useState } from "react";

/**
 * An Instagram reel (or a post, with kind="post"), embedded with Instagram's own player. Instagram sizes its player once, when it loads, so the
 * player is only created once the slot is near the screen and laid out at its final width (otherwise it can lock
 * itself to a sliver). Until then a light placeholder keeps the space.
 */
/** Instagram post embeds lay out properly from about this width; narrower slots get a scaled-down copy. */
const POST_WIDTH = 340, POST_HEIGHT = 640;

export function InstagramReel({ id, title, kind = "reel" }: { id: string; title: string; kind?: "reel" | "post" }) {
  const path = kind === "post" ? "p" : "reel";
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      // Wait a frame so the layout has settled, then load the player at the slot's real width.
      requestAnimationFrame(() => { const measured = Math.round(element.getBoundingClientRect().width); if (measured > 150) { setWidth(measured); observer.disconnect(); } });
    }, { rootMargin: "300px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <figure className="ig-reel">
    <div ref={box} className="ig-reel-slot">
      {width > 0 && kind === "post" ? <div className="ig-post-scale" style={{ height: Math.round(POST_HEIGHT * Math.min(1, width / POST_WIDTH)) }}>
          {/* Posts load at Instagram's comfortable width, then scale down to fit narrow slots (it squashes below ~330 px). */}
          <iframe src={`https://www.instagram.com/p/${id}/embed/`} title={title} width={POST_WIDTH} height={POST_HEIGHT} scrolling="no" allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
            style={{ width: POST_WIDTH, height: POST_HEIGHT, transform: `scale(${Math.min(1, width / POST_WIDTH)})`, transformOrigin: "top left" }} />
        </div>
      : width > 0 ? <iframe src={`https://www.instagram.com/${path}/${id}/embed/`} title={title} width={width} height={640} allowFullScreen scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" />
        : <div className="ig-reel-placeholder" aria-hidden><span>▶</span></div>}
    </div>
    <figcaption><a href={`https://www.instagram.com/${path}/${id}/`} target="_blank" rel="noopener noreferrer">{kind === "post" ? "View on Instagram ↗" : "Watch on Instagram ↗"}</a></figcaption>
  </figure>;
}
