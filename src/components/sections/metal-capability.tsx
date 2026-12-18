import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/media/hero-video";
import { videos } from "@/lib/data/media";

const cs = "/media/case-studies/manhari-group-brass-sign";
const clips = [
  { video: videos.metalCnc, caption: "Laser cutting brass" },
  { video: videos.aluminiumCncA, caption: "Laser cutting aluminium" },
  { video: videos.aluminiumCncB, caption: "Our CNC fibre laser" },
];
const photos = [
  { src: `${cs}/brass-faced-backlit-letter-assembled.webp`, alt: "Laser-cut brass face on a backlit 3D letter", caption: "Brass-faced 3D letter" },
  { src: `${cs}/brass-ring-and-australia-cut-out-logo-assembly.webp`, alt: "Laser-cut brass ring and Australia cut-out for a logo sign", caption: "Laser-cut brass ring" },
  { src: `${cs}/manhari-group-illuminated-brass-ring-logo-sign.webp`, alt: "Finished backlit brass logo sign glowing warm white", caption: "Finished backlit logo" },
];
const types = ["3D metal letters", "Cut-out logos", "Backlit & halo-lit signs", "Plaques & panels", "Rustic metal signs", "Brass", "Stainless steel", "Corten (rusted) steel", "Aluminium", "Brushed, polished or painted"];

/** "Metal signs, cut to any shape": the fibre laser / CNC capability, with the Manhari brass sign as the example. */
export function MetalCapability({ caseLink = true }: { caseLink?: boolean }) {
  return <section className="section metal-cap"><div className="metal-cap-panel">
    <div className="container metal-cap-grid">
      <div className="metal-cap-text">
        <span className="eyebrow">IN-HOUSE METAL FABRICATION · CNC & FIBRE LASER</span>
        <h2 className="heading-lg">Metal signs,<br/><em>cut to any shape.</em></h2>
        <p className="body-lg">We laser cut and CNC cut metal in our own workshop, so your sign can be any size, shape or finish. From a single brass logo to a full set of backlit letters, every piece is cut to your artwork, assembled, wired and installed by our team.</p>
        <ul className="metal-cap-types" aria-label="Metal sign types and materials">{types.map((type) => <li key={type}>{type}</li>)}</ul>
        <div className="metal-cap-actions">
          <Link className="button button-orange" href="/quote">Get a metal sign quote</Link>
          {caseLink && <Link className="text-link" href="/case-studies/manhari-group-backlit-brass-signage">See the brass sign we made →</Link>}
        </div>
      </div>
      <div className="metal-cap-media">
        {clips.map((clip) => <figure key={clip.video.src} className="metal-cap-video"><HeroVideo video={clip.video} /><figcaption>{clip.caption}</figcaption></figure>)}
        {photos.map((photo) => <figure key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 50vw, 25vw" /><figcaption>{photo.caption}</figcaption></figure>)}
      </div>
    </div></div>
    <style>{`
      html body .metal-cap{padding-top:0;padding-bottom:0}html body .metal-cap-panel{margin:0 clamp(8px,1.2vw,18px);padding:clamp(48px,7vw,88px) 0;border-radius:var(--r-lg,28px);background:radial-gradient(120% 90% at 85% 10%,#1d2738 0%,#0b0f16 62%);color:#fff;overflow:hidden;box-shadow:var(--shadow-3,0 30px 60px -30px rgba(0,0,0,.5))}
      html body .metal-cap .eyebrow{color:#e8b85a}
      html body .metal-cap h2{color:#fff;margin:14px 0 14px}.metal-cap h2 em{font-style:normal;background:linear-gradient(90deg,#f3d38a,#c8923a);-webkit-background-clip:text;background-clip:text;color:transparent}
      html body .metal-cap .body-lg{color:#cfd6e0;max-width:560px}
      .metal-cap-grid{display:grid;grid-template-columns:1fr 1.05fr;gap:6%;align-items:center}
      .metal-cap-types{list-style:none;padding:0;margin:22px 0 26px;display:flex;flex-wrap:wrap;gap:8px}
      html body .metal-cap-types li{padding:7px 13px;border-radius:999px;border:1px solid rgba(232,184,90,.35);background:rgba(232,184,90,.08);color:#f1dcae;font-size:13px;font-weight:600}
      .metal-cap-actions{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:center}html body .metal-cap-actions .text-link{color:#fff}
      .metal-cap-media{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
      .metal-cap-media figure{position:relative;margin:0;border-radius:18px;overflow:hidden;background:#151b25}
      .metal-cap-media figure{aspect-ratio:3/4}.metal-cap-video .hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
      .metal-cap-media img{object-fit:cover}
      .metal-cap-media figcaption{position:absolute;left:0;right:0;bottom:0;padding:22px 12px 10px;font-size:12px;font-weight:700;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff}
      @media(max-width:900px){.metal-cap-grid{grid-template-columns:1fr;gap:28px}.metal-cap-media{order:-1}}
      @media(max-width:560px){.metal-cap-media{gap:6px}.metal-cap-media figure{border-radius:14px}.metal-cap-media figcaption{font-size:10.5px;padding:18px 8px 7px}.metal-cap-types li{font-size:12px;padding:6px 11px}}
    `}</style>
  </section>;
}
