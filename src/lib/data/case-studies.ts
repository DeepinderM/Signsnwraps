// Case studies: full project stories (challenge → design → production → installation → result) with before / after
// photos, a client quote, FAQs and Instagram reels. Content from Assets/case - study projects/<project>/<slug>.md;
// photos are copied to public/media/case-studies/<project>/. Add a project by adding an entry here.

export type CaseImage = { src: string; alt: string; width: number; height: number };
export type CaseFaq = { question: string; answer: string };
/** A self-hosted video with its own VideoObject structured data (duration as ISO 8601, e.g. PT7S). */
export type CaseVideo = { src: string; poster: string; title: string; description: string; width: number; height: number; duration: string; uploadDate: string };
export type CaseStudy = {
  slug: string; title: string; seoTitle: string; metaDescription: string; summary: string;
  client: string; industry: string; location: string; service: string; signageTypes: string;
  /** e.g. "8 days (20–28 October 2026), from design to installation"; optional. */
  timeline?: string;
  /** Project snapshot rows; when set, used instead of the standard rows built from the fields above. */
  snapshot?: [string, string][];
  /** Two or three headline facts for cards and the home page: [value, label]. */
  highlights: [string, string][];
  /** Date the case study is published (and the project date for structured data). */
  published: string;
  /** label: snapshot row name (default "Signage partner"); note: text after the link; logo: partner logo in the partner section. */
  partner?: { name: string; url: string; label?: string; note?: string; logo?: "quickneons" | "quick-signage" };
  startDate?: string; completedDate?: string; category: string; services: string[];
  /** Where the case study is highlighted: "signs", "wraps", a signs page (signage, shopfronts, printing, neon), "vehicle-wraps", "fleet". */
  tags: string[];
  featured: CaseImage;
  /** Where to anchor the hero crop (CSS object-position), e.g. "center 25%" when the sign sits high in a portrait photo. */
  heroPosition?: string;
  /** A promise shown as a highlighted callout right after the snapshot, e.g. a written warranty: badge, title, intro, points. */
  promise?: { badge: string; title: string; intro: string; points: { label: string; text: string }[] };
  /** How the client found us and how the job began, as short numbered steps (shown before the challenge). */
  journey?: { title: string; intro: string; steps: { label: string; text: string }[] };
  challenge: { title: string; paragraphs: string[]; needs: string[]; before: CaseImage[] };
  design?: { title: string; intro: string; points: { label: string; text: string }[]; finish?: string; image?: CaseImage };
  /** Mockups on photos of the real site: one numbered step per sign, then the mockup images. */
  mockups?: { title: string; intro: string; text?: string[]; steps?: { label: string; text: string }[]; images: CaseImage[] };
  specs?: { title: string; columns: string[]; rows: string[][]; note?: string };
  /** Either labelled points (two columns), or paragraphs with a gallery and an optional video. */
  production?: { title: string; intro: string; points?: { label: string; text: string }[]; paragraphs?: string[]; images?: CaseImage[]; video?: CaseVideo };
  /** Behind-the-build videos in captioned groups (muted, portrait), shown after production. */
  build?: { title: string; intro: string; groups: { title: string; text?: string; videos: CaseVideo[] }[] };
  /** Show the "Metal signs, cut to any shape" CNC and fibre laser section (after production). */
  metalCapability?: boolean;
  /** images: two or more photos shown as a row under the text (instead of the single side image). */
  installation?: { title: string; paragraphs: string[]; image?: CaseImage; images?: CaseImage[]; video?: CaseVideo };
  result: { title: string; paragraphs: string[]; after: CaseImage[]; video?: CaseVideo };
  /** Long-term client: the other work we've done for them. */
  relationship?: { title: string; intro: string; items: { label: string; text: string }[]; outro: string };
  /** Client review. `approved: false` keeps a drafted review off the site until the client has confirmed it. */
  quote?: { text: string; name: string; role: string; approved?: boolean };
  why?: { title: string; points: { label: string; text: string }[] };
  partnerSection?: { title: string; paragraphs: string[]; image?: CaseImage };
  faqs: CaseFaq[];
  /** Instagram reel ids (instagram.com/reel/<id>/), shown as embedded videos. */
  reels: string[];
  /** Earlier jobs for the same client: captioned photo groups and self-hosted videos. */
  earlier?: { title: string; intro: string; groups: { title: string; text: string; images: CaseImage[] }[]; videos: { src: string; poster: string; title: string; width: number; height: number }[] };
  cta: { title: string; text: string };
};

const dir = "/media/case-studies/car-pro-automotive";
const landscape = { width: 1448, height: 1086 }, portrait = { width: 1200, height: 1600 };
const bre = "/media/case-studies/bombay-real-estate-truganina", mock = { width: 1600, height: 1131 };
const early = `${bre}/earlier`;
const len = "/media/case-studies/lentils-indian-cuisine-armstrong-creek";
const dan = "/media/case-studies/dans-seafood-outlet-williamstown";
const ssg = "/media/case-studies/southern-services-group-ute-fleet";
const acl = "/media/case-studies/a-class-fencing-ute-signage";
const ck = "/media/case-studies/country-kids-learning-center-ravenhall";
const fg = "/media/case-studies/feelgood-australia-laverton-north";
const sm = "/media/case-studies/sensormine-ute-signage";
const bf = "/media/case-studies/burger-frenzi-mill-park";
const jims = "/media/case-studies/jims-tree-stump-removal-truck", jimsWide = { width: 1800, height: 1350 }, jimsTall = { width: 1350, height: 1800 }, jimsMock = { width: 1800, height: 1273 };
const mhg = "/media/case-studies/manhari-group-brass-sign", mhgTall = { width: 900, height: 1600 };
const arp = "/media/case-studies/aspect-roof-plumbing", arpMock = { width: 1754, height: 1241 };
const tbp = "/media/case-studies/the-beauty-palette-geelong-west", tbpWide = { width: 1800, height: 1350 }, tbpTall = { width: 1350, height: 1800 };
const myt = "/media/case-studies/myt-framing-ravenhall", mytMock = { width: 1800, height: 1273 };
const ort = "/media/case-studies/ortec-finance-melbourne", ortPhoto = { width: 1800, height: 1350 }, ortMock = { width: 1800, height: 1273 };
const jac = "/media/case-studies/james-an-college-geelong", jacPhoto = { width: 1800, height: 1350 }, jacMock = { width: 1287, height: 910 };
/** A muted, portrait (720 x 1280) workshop clip for Burger Frenzi. */
const bfClip = (name: string, title: string, description: string, seconds: number): CaseVideo => ({ src: `${bf}/${name}.mp4`, poster: `${bf}/${name}-poster.webp`, title, description, width: 720, height: 1280, duration: `PT${Math.round(seconds)}S`, uploadDate: "2026-12-08" });

export const caseStudies: CaseStudy[] = [
  {
    slug: "car-pro-automotive-3d-signage-geelong",
    title: "Car Pro Automotive: 3D Illuminated Signage for a New South Geelong Workshop",
    seoTitle: "Car Pro Automotive 3D Signage Geelong | Case Study",
    metaDescription: "How we designed, built and installed 3D illuminated and non-lit signage for Car Pro Automotive's new South Geelong workshop in just 8 days.",
    summary: "Signs N' Wraps designed, fabricated and installed a complete set of 3D illuminated and non-lit building signage for Car Pro Automotive at 161 Fyans St, South Geelong VIC 3220. The whole job, from first design on 20 October to final installation on 28 October 2026, took just 8 days, delivered with our signage partner, Quick Signage. It included illuminated 3D \"CAR PRO AUTOMOTIVE\" signs on the main fascia and corner, non-lit 3D service lists on two elevations, a non-lit entrance sign for the workshop's Euro and Land Rover specialty, and red vinyl trim lines across the facade.",
    client: "Car Pro Automotive",
    industry: "Automotive repair and servicing workshop",
    location: "161 Fyans St, South Geelong VIC 3220",
    service: "3D building signage: design, fabrication and installation",
    signageTypes: "3D illuminated letters, 3D non-lit letters, vinyl trim lines",
    timeline: "8 days (20–28 October 2026), from design to installation",
    highlights: [["8 days", "design to installation"], ["3D letters", "illuminated & non-lit"], ["South Geelong", "automotive workshop"]],
    published: "2026-10-28",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    startDate: "2026-10-20", completedDate: "2026-10-28", category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts"],
    services: ["3D illuminated letters", "3D non-lit letters", "Vinyl trim lines", "Design, fabrication and installation"],
    featured: { src: `${dir}/car-pro-automotive-3d-signage-geelong-corner.webp`, alt: "Car Pro Automotive workshop in South Geelong with illuminated red 3D letters and non-lit 3D service signage", ...landscape },
    challenge: {
      title: "The challenge: a new address and a blank building",
      paragraphs: [
        "Car Pro Automotive has been a Signs N' Wraps customer for a while. When the workshop moved to a new site on Fyans St in South Geelong, the building had no branding at all. It was blank cladding, and the roadside pylon frame was empty.",
        "For a mechanic, a move is risky. Regular customers need to find the new workshop easily, and drivers passing on Fyans St need to know who is there and what services they offer. Car Pro needed signage that:",
      ],
      needs: ["worked on a busy road, readable from a moving car", "named their services clearly, not just their brand", "stood out at night as well as during the day", "went up fast, so the move didn't cost them trade"],
      before: [
        { src: `${dir}/car-pro-automotive-south-geelong-before-blank-facade.webp`, alt: "Blank white facade of Car Pro Automotive's new workshop in South Geelong before signage", ...portrait },
        { src: `${dir}/car-pro-automotive-before-entrance.webp`, alt: "Unbranded entrance of Car Pro Automotive's Fyans St building before signage installation", ...portrait },
        { src: `${dir}/car-pro-automotive-before-side-wall.webp`, alt: "Blank side wall of Car Pro Automotive's South Geelong workshop before 3D lettering", ...portrait },
        { src: `${dir}/car-pro-automotive-before-corner.webp`, alt: "Corner of the Car Pro Automotive building before signage, South Geelong", ...portrait },
        { src: `${dir}/car-pro-automotive-before-empty-pylon-frame.webp`, alt: "Empty roadside pylon sign frame at 161 Fyans St, South Geelong", ...portrait },
      ],
    },
    design: {
      title: "Design: making every wall work",
      intro: "We planned the signage around how people actually see the building: drivers approaching from both directions, customers pulling into the car park, and people walking to the front door.",
      points: [
        { label: "Main fascia", text: "illuminated red \"CAR PRO\" 3D letters with illuminated \"AUTOMOTIVE\" lettering underneath. This is the hero sign, built to be seen from a distance." },
        { label: "Corner tower", text: "the illuminated Car Pro Automotive logo above non-lit \"ROADWORTHY\" and \"EV & TYRES\" lettering, so drivers coming from the side can see it." },
        { label: "Service lists", text: "Roadworthy, Log Book Service, Diagnostics, EV & Hybrids and Mobile Services, in bold non-lit 3D letters on the street-facing walls. Customers know what Car Pro does before they even pull in." },
        { label: "Entrance sign", text: "\"EURO & LAND ROVER SPECIALIST\" above the entry in non-lit 3D letters, highlighting the workshop's specialist skills right where customers walk in." },
      ],
      finish: "To finish the look, we applied red vinyl trim lines along the roofline and fascia edges of the newly painted charcoal facade. They frame every sign and tie the building into Car Pro's red, white and charcoal branding.",
    },
    production: {
      title: "Production: illuminated and non-lit 3D letters",
      intro: "The package combined two types of 3D lettering with custom vinyl:",
      points: [
        { label: "Illuminated (front-lit) 3D letters", text: "for the \"CAR PRO AUTOMOTIVE\" signs on the main fascia and corner. LEDs inside each letter light up the face, so the brand stays visible after dark and on overcast Geelong evenings." },
        { label: "Non-lit 3D letters", text: "for the service lists, \"ROADWORTHY / EV & TYRES\" and the \"EURO & LAND ROVER SPECIALIST\" entrance sign. These give the same depth and premium look at a lower cost, and suit information people read up close or in daylight." },
        { label: "Red vinyl trim lines", text: "cut and applied along the facade edges, adding a sharp brand accent without extra hardware." },
      ],
    },
    installation: {
      title: "Installation: done in 8 days",
      paragraphs: ["Our installation team, together with our signage partner Quick Signage, fitted every sign using an elevated work platform, positioning each letter precisely on the facade panels so the lines sat level and evenly spaced. Work started on 20 October, and the last letter went up at 7:26 pm on 28 October 2026. That's 8 days from first design to finished building."],
      image: { src: `${dir}/euro-land-rover-specialist-entrance-sign-geelong.webp`, alt: "Euro and Land Rover Specialist 3D entrance sign being installed at Car Pro Automotive Geelong", ...landscape },
    },
    result: {
      title: "The result: a workshop you can't miss",
      paragraphs: ["Car Pro Automotive's new South Geelong workshop now explains itself at a glance. The illuminated Car Pro Automotive signs stay visible at night, red vinyl trim lines frame the building, every key service is spelled out in 3D letters, and the Euro and Land Rover specialty is clear the moment customers arrive."],
      after: [
        { src: `${dir}/car-pro-automotive-illuminated-fascia-sign.webp`, alt: "Front view of Car Pro Automotive's illuminated 3D fascia sign and non-lit service list", ...landscape },
        { src: `${dir}/mechanic-workshop-3d-service-lettering-geelong.webp`, alt: "Close-up of non-lit 3D letters listing roadworthy, log book service, diagnostics, EV and hybrids and mobile services", ...landscape },
      ],
    },
    quote: { text: "Moving into a new workshop is stressful enough, so we needed our signage done fast and done right. Signs N' Wraps designed, built and installed everything in just over a week. Now the building tells people exactly who we are and what we do, and the lit CAR PRO letters stand out on Fyans St day and night. Our customers keep telling us how good the new place looks.", name: "Karam Singh", role: "Director, Car Pro Automotive" },
    why: {
      title: "Why this signage works for an automotive workshop",
      points: [
        { label: "Services on the building = more of the right enquiries.", text: "Drivers searching for a roadworthy or log book service see it straight from the road." },
        { label: "Lighting extends visibility.", text: "Illuminated letters keep advertising after hours, when many people drive past." },
        { label: "Multiple viewing angles.", text: "Signs on the corner, fascia and entrance mean the building is branded from every direction." },
        { label: "3D letters look premium.", text: "The depth and shadow of raised lettering signal an established, trustworthy business." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage, a Geelong-based signage company. On the Car Pro Automotive project, the two teams worked side by side to design, fabricate and install every sign in 8 days. For Geelong customers, that partnership means local know-how and faster turnaround, backed by the Signs N' Wraps consultation and design process."],
      image: { src: `${dir}/car-pro-automotive-quick-signage-partner-south-geelong.webp`, alt: "Red CAR PRO illuminated 3D letter sign in South Geelong with the Quick Signage van on site", ...landscape },
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "How long does 3D signage take to design and install?", answer: "For Car Pro Automotive in South Geelong, design, fabrication and installation took 8 days. Timelines depend on the size of the job, the number of signs, whether council permits are needed and site access. We give you a clear timeline at your consultation." },
      { question: "What is the difference between illuminated and non-lit 3D letters?", answer: "Illuminated (front-lit) 3D letters have LEDs inside, and the light shines through a translucent face so the letters glow at night. Non-lit 3D letters are solid raised letters with no lighting. They cost less and suit service lists, secondary signs and areas that are well lit." },
      { question: "What signage does a mechanic or automotive workshop need?", answer: "Most workshops benefit from a main illuminated brand sign, a list of key services such as roadworthy, log book servicing, diagnostics and EV and hybrid servicing, entrance or specialty signage, and a roadside pylon sign if the site has one." },
      { question: "Do I need a council permit for business signage in Geelong?", answer: "Some signs need a planning permit from the City of Greater Geelong, especially illuminated signs, large signs and pylon signs. It depends on your zone and the sign type. We check permit requirements during your consultation." },
      { question: "Do you install signage in Geelong?", answer: "Yes. Signs N' Wraps designs, fabricates and installs business signage for clients in Geelong and across Melbourne, from our Laverton North store, working with our Geelong-based signage partner, Quick Signage." },
    ],
    reels: ["Dfx6U9jhq-0", "DfgGmTTvnhZ"],
    cta: { title: "Planning new signage for your business?", text: "Moving premises, rebranding or just not being seen? Book a free signage consultation with our team. We'll walk you through 3D letters, illuminated signs and building signage options that suit your site and budget." },
  },
  {
    slug: "bombay-real-estate-truganina-signage",
    title: "Bombay Real Estate: Complete Office Signage for a New Truganina Location",
    seoTitle: "Bombay Real Estate Truganina Signage | Case Study",
    metaDescription: "3D illuminated logos, a lightbox, halo-lit and acrylic signs and door vinyl for Bombay Real Estate's new Truganina office. See the full fit-out.",
    summary: "When Bombay Real Estate opened its new office at Level 1, 180/150 Palmers Road, Truganina, Signs N' Wraps and our signage partner Quick Signage delivered the full signage package, inside and out. It included front and side 3D illuminated logos with a purple halo glow, a double-sided cantilever lightbox, a halo-lit ACP push-through logo for the lounge, an acrylic \"Bombay Group\" directory sign and a printed glass door vinyl. Bombay Real Estate is a long-standing client: our team has been doing their signage for a few years.",
    client: "Bombay Real Estate Pty Ltd",
    industry: "Real estate agency",
    location: "Level 1, 180/150 Palmers Road, Truganina VIC 3029",
    service: "Design, mockups, fabrication and installation",
    signageTypes: "3D illuminated logos, cantilever lightbox, halo-lit ACP logo, acrylic on stand-offs, door vinyl",
    snapshot: [
      ["Client", "Bombay Real Estate Pty Ltd"], ["Industry", "Real estate agency"], ["Location", "Level 1, 180/150 Palmers Road, Truganina VIC 3029"],
      ["Scope", "6 signs: exterior, entrance and interior"], ["Sign types", "3D illuminated logos, cantilever lightbox, halo-lit ACP logo, acrylic on stand-offs, door vinyl"],
      ["Service", "Design, mockups, fabrication and installation"],
    ],
    highlights: [["6 signs", "inside and out"], ["Purple halo", "3D illuminated logos"], ["Truganina", "real estate office"]],
    published: "2026-11-20",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts"],
    services: ["3D illuminated logo signs (front and side)", "Double-sided cantilever lightbox", "Halo-lit ACP push-through logo", "Acrylic sign on stand-offs", "Glass door vinyl", "Design, fabrication and installation"],
    heroPosition: "center 10%",
    featured: { src: `${bre}/bombay-real-estate-truganina-shopfront-signage.webp`, alt: "Bombay Real Estate office in Truganina with a 3D illuminated logo sign on the building facade", width: 898, height: 1600 },
    challenge: {
      title: "The challenge: one brand, a sixth office",
      paragraphs: [
        "Bombay Real Estate sells residential property and provides leasing services for its landlords. Part of the Bombay Group, it has offices across Melbourne's north (Wollert, Mickleham, Craigieburn and Donnybrook) and has now opened its first office in Melbourne's west, in Truganina. After a few years of working with our team on their signage, they came back for the new office.",
        "As director Jatin Mehta put it, standing out is one thing, but how to stand out is another. The team had a clear vision for the West office, and our job was to deliver it.",
        "The building was a brand-new, two-storey commercial unit with no branding. The client needed signage that would:",
      ],
      needs: ["make the office easy to spot from Palmers Road and the car park", "match the look of the other Bombay offices", "guide visitors from the front door, up the stairs and into the office", "give the reception and lounge a premium, finished feel"],
      before: [
        { src: `${bre}/bombay-real-estate-truganina-before-facade.webp`, alt: "Bombay Real Estate's new Truganina building before signage", width: 390, height: 523 },
        { src: `${bre}/bombay-real-estate-truganina-before-building-corner.webp`, alt: "Corner of the new Truganina commercial building before Bombay Real Estate signage", width: 387, height: 511 },
        { src: `${bre}/bombay-real-estate-before-stairwell-wall.webp`, alt: "Blank stairwell wall in the Bombay Real Estate Truganina office before signage", width: 960, height: 1280 },
      ],
    },
    mockups: {
      title: "Design and mockups: six signs, one look",
      intro: "We mapped out every spot a client would see the brand and prepared a mockup for each sign on photos of the real site. The client could see exactly how each sign would look before anything was made.",
      steps: [
        { label: "Front 3D illuminated logo", text: "4260 mm wide x 1410 mm high, facing the street." },
        { label: "Side 3D illuminated logo", text: "3050 mm wide x 1010 mm high, for drivers coming from the side." },
        { label: "Cantilever lightbox", text: "500 x 500 mm, double-sided, at the entrance." },
        { label: "Glass door vinyl", text: "2300 x 930 mm print with the logo, QR code, address, trading hours and contact details." },
        { label: "Halo-lit ACP push-through logo", text: "a feature sign for the arched lounge wall." },
        { label: "\"Bombay Group\" directory sign", text: "listing all five office locations, in the stairwell." },
      ],
      images: [
        { src: `${bre}/bombay-real-estate-mockup-front-3d-illuminated-logo.webp`, alt: "Mockup of Bombay Real Estate front 3D illuminated logo sign, 4260 mm by 1410 mm", ...mock },
        { src: `${bre}/bombay-real-estate-mockup-side-3d-illuminated-logo.webp`, alt: "Mockup of Bombay Real Estate side 3D illuminated logo sign", ...mock },
        { src: `${bre}/bombay-real-estate-mockup-cantilever-lightbox.webp`, alt: "Mockup of Bombay Real Estate 500 mm double-sided cantilever lightbox", ...mock },
        { src: `${bre}/bombay-real-estate-mockup-glass-door-vinyl.webp`, alt: "Mockup of Bombay Real Estate printed vinyl on the glass entrance door", ...mock },
        { src: `${bre}/bombay-real-estate-mockup-halo-lit-acp-logo.webp`, alt: "Mockup of Bombay Real Estate halo-lit ACP push-through logo on an arched wall", ...mock },
        { src: `${bre}/bombay-real-estate-mockup-acrylic-group-directory.webp`, alt: "Mockup of Bombay Group acrylic directory sign listing five office locations", ...mock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size", "Construction", "Lighting"],
      rows: [
        ["Front 3D logo", "4260 x 1410 mm", "50 mm fabricated acrylic, white face, satin black returns, on stand-offs", "Illuminated face + RGB LED purple halo glow"],
        ["Side 3D logo", "3050 x 1010 mm", "Same as front logo", "Illuminated face + RGB LED purple halo glow"],
        ["Cantilever lightbox", "500 x 500 mm", "Double-sided, opal acrylic faces, wall bracket", "Internally lit"],
        ["Door vinyl", "2300 x 930 mm", "Printed vinyl on clear, applied inside the glass", "Non-lit"],
        ["Lounge logo", "Custom", "ACP push-through, matte finish", "Halo-lit"],
        ["Group directory", "Custom", "10 mm acrylic on stand-offs, matte finish", "Non-lit"],
      ],
    },
    installation: {
      title: "Production and installation",
      paragraphs: [
        "The two building logos are 50 mm fabricated acrylic with white illuminated faces and satin black returns. They sit on stand-offs, with RGB LEDs on the back that throw a purple glow onto the facade, matching Bombay's brand colour after dark. Both were installed high on the metal-clad facade using a lift.",
        "Inside, the lounge logo was fitted to the arched feature wall. It is an ACP push-through sign that stands off the wall with a halo glow behind it. The acrylic directory sign went up in the stairwell, and the door vinyl was applied to the inside of the glass so it stays protected from the weather.",
      ],
      image: { src: `${bre}/bombay-real-estate-3d-letters-led-modules-workshop.webp`, alt: "Bombay Real Estate 3D letters with LED modules wired in, in the workshop before assembly", width: 1600, height: 1200 },
    },
    result: {
      title: "The result: a finished office from street to lounge",
      paragraphs: ["Bombay Real Estate's Truganina office now carries its brand all the way through. The 3D logos make the building easy to find from Palmers Road, the lightbox marks the entrance, and the door vinyl gives visitors every contact detail and a QR code before they step inside. Upstairs, the halo-lit lounge logo and the Bombay Group directory make the office feel as established as the group behind it."],
      after: [
        { src: `${bre}/bombay-real-estate-3d-illuminated-sign-truganina.webp`, alt: "Bombay Real Estate 3D illuminated logo sign on the Truganina office facade", width: 897, height: 1600 },
        { src: `${bre}/bombay-real-estate-3d-letters-side-angle.webp`, alt: "Side angle of Bombay Real Estate 3D acrylic letters on stand-offs", width: 898, height: 1600 },
        { src: `${bre}/bombay-real-estate-front-3d-logo-sign.webp`, alt: "Front view of Bombay Real Estate 3D logo sign", width: 898, height: 1600 },
        { src: `${bre}/bombay-real-estate-cantilever-lightbox-sign.webp`, alt: "Bombay Real Estate double-sided cantilever lightbox at the office entrance", width: 517, height: 920 },
        { src: `${bre}/bombay-real-estate-glass-door-vinyl-truganina.webp`, alt: "Printed vinyl on the glass entrance door of Bombay Real Estate Truganina", width: 1200, height: 1600 },
        { src: `${bre}/bombay-real-estate-halo-lit-logo-arched-wall.webp`, alt: "Halo-lit Bombay Real Estate logo on an arched lounge wall", width: 897, height: 1600 },
        { src: `${bre}/bombay-real-estate-halo-lit-push-through-logo-close-up.webp`, alt: "Close-up of Bombay Real Estate halo-lit push-through logo", width: 898, height: 1600 },
        { src: `${bre}/bombay-real-estate-office-lounge-halo-sign.webp`, alt: "Bombay Real Estate lounge with halo-lit logo sign", width: 1200, height: 1600 },
        { src: `${bre}/bombay-group-acrylic-directory-sign-stairwell.webp`, alt: "Bombay Group acrylic directory sign in the stairwell listing Wollert, Mickleham, Craigieburn, Donnybrook and Truganina", width: 1200, height: 1600 },
        { src: `${bre}/bombay-group-office-locations-acrylic-sign.webp`, alt: "Bombay Group office locations acrylic sign above the stairs", width: 897, height: 1600 },
      ],
    },
    quote: { text: "What we were really looking for, standing out is one thing, but how to stand out is another thing. We had a vision, and Deepinder and his team definitely delivered on it. My overall experience with Deepinder and his team from Quick Signage has been tremendous. Me and my business partner, Ravi, have been using them for a long time, and we're very happy with the service. I really recommend them to anyone looking to do anything in the signage space.", name: "Jatin Mehta", role: "Director, Bombay Real Estate" },
    why: {
      title: "Why this signage works for a real estate agency",
      points: [
        { label: "Seen from the road.", text: "Large illuminated logos on two sides of the building catch both passing traffic and the car park." },
        { label: "Branded after dark.", text: "The purple halo glow keeps the office visible in the evening, when many buyers and renters drive past." },
        { label: "Details at the door.", text: "The door vinyl answers the first questions (hours, phone, website) and the QR code takes people straight online." },
        { label: "One look across every office.", text: "Matching signs across the Bombay Group make each new branch feel established from day one." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage, led by founder Deepinder Singh Mann. Deepinder and his team have looked after Bombay Real Estate's signage for years. For the Truganina office, the two teams worked together on the mockups, fabrication and installation, giving the client one point of contact for all six signs."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What signage does a real estate office need?", answer: "Most real estate offices need a large building sign that can be seen from the road, a smaller sign at the entrance, door or window graphics with contact details and trading hours, and branded signs inside for reception and meeting areas. Bombay Real Estate's Truganina office used all four." },
      { question: "What is a halo-lit sign?", answer: "A halo-lit sign has LEDs behind it that shine back onto the wall, creating a soft glow around the edges. It looks premium and works well in receptions and lounges. Bombay Real Estate's lounge logo is an ACP push-through sign with a halo glow." },
      { question: "What is a cantilever lightbox sign?", answer: "A cantilever lightbox sticks out from the wall on a bracket, so people walking along the shopfront can see it from both directions. Bombay Real Estate's is a 500 x 500 mm double-sided lightbox with opal acrylic faces that light up evenly." },
      { question: "Can you match signage across multiple office locations?", answer: "Yes. Bombay Real Estate has worked with our team for a few years, across more than one of their offices. Keeping the same logo files, colours and sign styles means every location looks like part of one brand." },
      { question: "Do you install signage in Truganina and Melbourne's west?", answer: "Yes. Truganina is close to our Laverton North store, and we design, fabricate and install business signage across Melbourne's west and Geelong, working with our signage partner, Quick Signage." },
    ],
    earlier: {
      title: "Earlier projects for Bombay Real Estate",
      intro: "Truganina isn't the first Bombay office we've branded. Our team has looked after Bombay Real Estate's signage for a few years, and these are some of the earlier jobs: shopfront fascias, window graphics, reception logos, office interiors, lightboxes and hanging signs.",
      groups: [
      { title: "Shopfront fascia signs", text: "A full blue fascia with 3D illuminated Bombay logos, the 1800 BOMBAY number and the website, installed and lit up at night.", images: [
          { src: `${early}/bombay-real-estate-blue-fascia-shopfront-sign.webp`, alt: "Bombay Real Estate shopfront with a blue fascia sign, 3D logos and the 1800 BOMBAY number", width: 1024, height: 768 },
          { src: `${early}/bombay-real-estate-3d-logo-fascia-close.webp`, alt: "3D illuminated Bombay logo on a blue shopfront fascia", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-illuminated-fascia-at-night.webp`, alt: "Bombay Real Estate fascia signs lit up at night", width: 1280, height: 720 },
          { src: `${early}/bombay-real-estate-shopfront-fascia-wide.webp`, alt: "Wide view of a Bombay Real Estate shopfront fascia with illuminated logos", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-fascia-sign-installation.webp`, alt: "Installer fitting Bombay Real Estate fascia signage from a ladder", width: 1280, height: 960 },
        ] },
      { title: "Window and glass graphics", text: "Printed window graphics, gradient frosting, award badges and trading details on the glass.", images: [
          { src: `${early}/bombay-real-estate-window-graphics-awards.webp`, alt: "Bombay Real Estate window graphics with award badges", width: 768, height: 1024 },
          { src: `${early}/bombay-real-estate-shopfront-window-graphics.webp`, alt: "Bombay Real Estate shopfront with printed window graphics", width: 1024, height: 768 },
          { src: `${early}/bombay-real-estate-window-frosting-graphics.webp`, alt: "Bombay Real Estate window graphics with purple gradient frosting", width: 1280, height: 719 },
          { src: `${early}/bombay-real-estate-glass-door-script-logo.webp`, alt: "Bombay script logo vinyl on a glass shopfront at dusk", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-window-lettering-night.webp`, alt: "Bombay Real Estate glass shopfront lettering lit from inside at night", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-glass-trading-details-vinyl.webp`, alt: "Trading details and contact vinyl on a Bombay Real Estate glass door", width: 768, height: 1024 },
        ] },
      { title: "Illuminated reception logos", text: "3D illuminated Bombay logos as the feature on reception walls.", images: [
          { src: `${early}/bombay-real-estate-illuminated-reception-logo.webp`, alt: "Illuminated 3D Bombay Real Estate logo on a reception wall", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-3d-reception-logo-glow.webp`, alt: "3D Bombay Real Estate logo with a soft glow on a reception wall", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-reception-logo-wall.webp`, alt: "Illuminated Bombay logo on a white reception wall", width: 1024, height: 768 },
          { src: `${early}/bombay-real-estate-reception-feature-wall.webp`, alt: "Bombay Real Estate logo on a reception feature wall", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-reception-counter-logo.webp`, alt: "Bombay Real Estate logo behind a reception counter", width: 960, height: 1280 },
        ] },
      { title: "Office interiors", text: "Logo walls in the open-plan office and meeting rooms, and a map wall graphic of Craigieburn.", images: [
          { src: `${early}/bombay-real-estate-office-wall-logo.webp`, alt: "Bombay Real Estate logo on an open-plan office wall", width: 1280, height: 944 },
          { src: `${early}/bombay-real-estate-meeting-room-logo.webp`, alt: "Bombay Real Estate logo in a meeting room", width: 913, height: 1200 },
          { src: `${early}/bombay-real-estate-office-logo-panel.webp`, alt: "Bombay Real Estate logo on an office wall panel", width: 895, height: 1200 },
          { src: `${early}/bombay-real-estate-craigieburn-map-wall-graphic.webp`, alt: "Map wall graphic of Craigieburn VIC 3064 with the Bombay logo", width: 960, height: 1280 },
        ] },
      { title: "Lightboxes and hanging signs", text: "Illuminated lightboxes and hanging signs, from fabrication in our workshop to the finished sign at night.", images: [
          { src: `${early}/bombay-real-estate-illuminated-lightbox-pylon.webp`, alt: "Illuminated Bombay Real Estate lightbox sign at night", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-lightbox-at-night.webp`, alt: "Bombay Real Estate lightbox glowing at a shopfront at night", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-lightbox-fabrication.webp`, alt: "Bombay Real Estate lightbox being fabricated in the workshop", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-hanging-sign.webp`, alt: "Bombay Real Estate hanging sign under a shopfront awning", width: 960, height: 1280 },
          { src: `${early}/bombay-real-estate-hanging-sign-shopfront.webp`, alt: "Bombay Real Estate hanging sign above a shopfront walkway", width: 1280, height: 960 },
          { src: `${early}/bombay-real-estate-entrance-lightbox-night.webp`, alt: "Bombay Real Estate entrance lightbox at night", width: 960, height: 1280 },
        ] },
      ],
      videos: [
        { src: `${early}/bombay-real-estate-fascia-final-result-video.mp4`, poster: `${early}/bombay-real-estate-fascia-final-result-video-poster.webp`, title: "The finished fascia signs", width: 1024, height: 576 },
        { src: `${early}/bombay-real-estate-shopfront-final-look-video.mp4`, poster: `${early}/bombay-real-estate-shopfront-final-look-video-poster.webp`, title: "The final look", width: 576, height: 1024 },
        { src: `${early}/bombay-real-estate-3d-sign-installation-video.mp4`, poster: `${early}/bombay-real-estate-3d-sign-installation-video-poster.webp`, title: "Installing the 3D illuminated sign", width: 576, height: 768 },
        { src: `${early}/bombay-real-estate-installing-fascia-video.mp4`, poster: `${early}/bombay-real-estate-installing-fascia-video-poster.webp`, title: "Fitting the fascia", width: 768, height: 576 },
        { src: `${early}/bombay-real-estate-lightbox-shopfront-video.mp4`, poster: `${early}/bombay-real-estate-lightbox-shopfront-video-poster.webp`, title: "Lightbox and shopfront", width: 768, height: 576 },
        { src: `${early}/bombay-real-estate-window-graphics-video.mp4`, poster: `${early}/bombay-real-estate-window-graphics-video-poster.webp`, title: "Window graphics", width: 848, height: 480 },
      ],
    },
    reels: ["DfnnJX8BBWL"],
    cta: { title: "Opening a new office or branch?", text: "Whether it's your first office or your sixth, we can design a signage package that makes it look established from day one. Book a free signage consultation and see mockups on photos of your own site before anything is made." },
  },
  {
    slug: "lentils-indian-cuisine-armstrong-creek-signage",
    title: "Lentils Indian Cuisine: Gold 3D Illuminated Signage for a New Armstrong Creek Restaurant",
    seoTitle: "Lentils Indian Cuisine Armstrong Creek Signage | Case Study",
    metaDescription: "Gold front-lit 3D letters on a 7.2 m black ACP panel, an outdoor lightbox and acrylic interior signage for Lentils Indian Cuisine in Armstrong Creek.",
    summary: "Lentils Indian Cuisine is expanding from its Torquay restaurant with a second branch at T10/11 Lagoon Street, Armstrong Creek. Signs N' Wraps and our signage partner Quick Signage designed, built and installed the new restaurant's signage. The package included 800 mm high front-lit 3D letters with gold-finish returns on a 7200 mm black ACP panel, an outdoor lightbox, and a 10 mm laser-cut acrylic 3D sign for the dining room.",
    client: "Lentils Indian Cuisine",
    industry: "Restaurant (Indian cuisine)",
    location: "T10/11 Lagoon Street, Armstrong Creek VIC 3217",
    service: "Site measure, design, mockups, fabrication, wiring and installation",
    signageTypes: "Front-lit 3D letters on ACP, lightbox, 10 mm acrylic 3D letters",
    snapshot: [
      ["Client", "Lentils Indian Cuisine"], ["Industry", "Restaurant (Indian cuisine)"], ["Location", "T10/11 Lagoon Street, Armstrong Creek VIC 3217"],
      ["Scope", "Main shopfront sign, outdoor lightbox, interior feature sign"], ["Sign types", "Front-lit 3D letters on ACP, lightbox, 10 mm acrylic 3D letters"],
      ["Finish", "Gold-finish letter returns on black"], ["Service", "Site measure, design, mockups, fabrication, wiring and installation"],
    ],
    highlights: [["800 mm", "front-lit gold 3D letters"], ["7.2 m", "black ACP sign panel"], ["Armstrong Creek", "Indian restaurant"]],
    published: "2026-11-24",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts"],
    services: ["Front-lit 3D illuminated letters", "Black ACP sign panel", "Outdoor lightbox", "10 mm laser-cut acrylic 3D sign (interior)", "Design, fabrication and installation"],
    featured: { src: `${len}/lentils-indian-cuisine-3d-illuminated-sign-armstrong-creek.webp`, alt: "Lentils Indian Cuisine 3D illuminated letter sign on the Armstrong Creek shopfront, the finished result", width: 1600, height: 1200 },
    heroPosition: "center 30%",
    challenge: {
      title: "The challenge: a second restaurant that feels premium from day one",
      paragraphs: [
        "Lentils Indian Cuisine has built a loyal following at its restaurant on Cliff Street in Torquay. Their second branch, in the new Armstrong Creek shopping precinct on Lagoon Street, opened into a brand-new building that was still under construction when we started.",
        "The client needed signage that would:",
      ],
      needs: ["make the restaurant stand out on a new strip of shops", "look premium, to match the dining experience inside", "glow at night, when most diners are choosing where to eat", "carry the brand inside, onto the arched feature wall in the dining room"],
      before: [
        { src: `${len}/lentils-armstrong-creek-before-shopfront.webp`, alt: "Lentils Indian Cuisine Armstrong Creek shopfront under construction before signage", width: 705, height: 534 },
        { src: `${len}/lentils-armstrong-creek-blank-facade-site-measure.webp`, alt: "Blank facade at T10/11 Lagoon Street, Armstrong Creek, during the site measure", width: 1600, height: 1200 },
        { src: `${len}/lentils-armstrong-creek-lightbox-frame-before.webp`, alt: "Empty outdoor lightbox frame at the Lentils Armstrong Creek site", width: 1200, height: 1600 },
        { src: `${len}/lentils-interior-arched-feature-wall-before.webp`, alt: "Arched interior feature wall at Lentils Armstrong Creek before signage", width: 1200, height: 1600 },
      ],
    },
    mockups: {
      title: "Design and mockups: gold on black",
      intro: "We started with a full site measure: the facade, the outdoor lightbox frame and the interior arched wall. We then prepared mockups showing different sign options on photos of the actual shopfront, so the client could compare them before choosing.",
      text: ["The final design uses gold-finish returns (the sides of each letter) against a black ACP panel. Gold on black gives a rich, upmarket look that suits a restaurant and stays readable from a distance."],
      images: [
        { src: `${len}/lentils-indian-cuisine-signage-mockup-options.webp`, alt: "Lentils Indian Cuisine signage mockup showing three design options", width: 1600, height: 1132 },
        { src: `${len}/lentils-indian-cuisine-signage-mockup-on-site.webp`, alt: "Mockup of the chosen Lentils Indian Cuisine sign on the Armstrong Creek shopfront", width: 1600, height: 1132 },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size", "Construction", "Lighting"],
      rows: [
        ["Main shopfront sign", "800 mm high letters on a 7200 mm wide panel", "3D letters with gold-finish returns, mounted on black ACP", "Front-lit (LED)"],
        ["Outdoor lightbox", "800 x 800 mm", "Lightbox with branded faces", "Illuminated"],
        ["Interior feature sign", "Custom, to suit arched wall", "10 mm laser-cut CNC acrylic 3D letters", "Non-lit"],
      ],
    },
    production: {
      title: "Production: built and wired in the workshop",
      intro: "Each letter was fabricated with gold-finish returns, then fitted with LED modules and wired by hand so the faces light up evenly. The letters were then mounted on the 7200 mm black ACP panel in the workshop, so the whole sign could be checked before it went to site.",
      paragraphs: ["The interior sign was laser-cut on a CNC machine from 10 mm acrylic, giving crisp, clean edges."],
      images: [
        { src: `${len}/lentils-3d-letters-gold-finish-fabrication.webp`, alt: "Gold-finish 3D letters for Lentils Indian Cuisine during fabrication", width: 1600, height: 1200 },
        { src: `${len}/lentils-3d-letter-led-modules-wiring.webp`, alt: "LED modules wired inside a Lentils 3D illuminated letter", width: 1200, height: 1600 },
        { src: `${len}/lentils-illuminated-letter-led-installation-workshop.webp`, alt: "Technician fitting LEDs into a 3D letter in the workshop", width: 1200, height: 1600 },
        { src: `${len}/lentils-gold-3d-letters-close-up.webp`, alt: "Close-up of gold 3D letters for the Lentils sign", width: 1600, height: 1200 },
        { src: `${len}/lentils-3d-letters-assembled-on-black-acp-panel.webp`, alt: "Lentils gold 3D letters assembled on a black ACP panel", width: 1600, height: 1200 },
        { src: `${len}/lentils-acp-panel-sign-assembly-workshop.webp`, alt: "Lentils Indian Cuisine ACP panel sign being assembled in the workshop", width: 1200, height: 1600 },
      ],
      video: { src: `${len}/lentils-3d-letter-acp-sign-workshop-video.mp4`, poster: `${len}/lentils-3d-letter-acp-sign-workshop-video-poster.webp`, title: "Lentils Indian Cuisine 3D letter sign in the workshop", description: "Gold-finish 3D letters mounted on a black ACP panel for Lentils Indian Cuisine, Armstrong Creek, before installation.", width: 720, height: 1280, duration: "PT7S", uploadDate: "2026-11-24" },
    },
    result: {
      title: "Installation and result: a shopfront that glows",
      paragraphs: ["Once installed, the sign was wired up so the letters glow at night. The gold returns catch the light by day, and after dark the letters glow warmly across the car park. The outdoor lightbox marks the entrance for people walking past, and the acrylic sign brings the brand inside, onto the dining room's arched feature wall."],
      after: [
        { src: `${len}/lentils-indian-cuisine-3d-illuminated-sign-armstrong-creek.webp`, alt: "Lentils Indian Cuisine 3D illuminated letter sign on the Armstrong Creek shopfront", width: 1600, height: 1200 },
        { src: `${len}/lentils-indian-cuisine-outdoor-lightbox-sign.webp`, alt: "Lentils Indian Cuisine outdoor lightbox sign at the restaurant entrance", width: 1200, height: 1600 },
      ],
    },
    // Approved by Ajay (confirmed 24 Nov 2026).
    quote: { text: "We wanted the Armstrong Creek restaurant to feel as special as our Torquay one from the day we opened. The team measured everything while the building was still being finished, showed us mockups on photos of our actual shopfront, and the gold letters look even better in person. At night the sign really glows, and customers often mention it when they walk in. Great work from start to finish, and very easy to deal with.", name: "Ajay", role: "Manager, Lentils Indian Cuisine", approved: true },
    why: {
      title: "Why this signage works for a restaurant",
      points: [
        { label: "Lit when it matters.", text: "Most diners choose where to eat in the evening, and front-lit letters keep the name visible after dark." },
        { label: "Premium look.", text: "Gold on black signals quality before a customer walks in." },
        { label: "Signs for drivers and walkers.", text: "The large panel sign reaches the car park and road, while the lightbox catches people on foot." },
        { label: "The brand continues inside.", text: "The acrylic feature sign carries the same identity into the dining room, which makes a great backdrop for customer photos." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage, a Geelong-based signage company. For Lentils Indian Cuisine, the two teams worked together on the site measure, mockups, fabrication, wiring and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What is the best sign for a restaurant shopfront?", answer: "For most restaurants, front-lit 3D letters on a backing panel work best. They are easy to read from the road, light up at night when diners are deciding where to eat, and the backing panel gives a clean, finished look. A smaller lightbox at the entrance helps people on foot." },
      { question: "What is a front-lit 3D letter sign?", answer: "Front-lit 3D letters have LED modules inside each letter, and the light shines out through the face so the letters glow. Lentils Indian Cuisine's 800 mm letters are front-lit with gold-finish returns, mounted on a 7200 mm black ACP panel." },
      { question: "What is an ACP sign panel?", answer: "ACP (aluminium composite panel) is a rigid, weatherproof sheet made of two thin aluminium skins with a solid core. It is a popular backing for 3D letters because it stays flat over long lengths and gives a smooth, high-contrast background." },
      { question: "Can you match signage for a second restaurant location?", answer: "Yes. When a business opens a new branch, we match its logo, colours and finishes so the new site feels instantly familiar to existing customers, while sizing every sign to suit the new building." },
      { question: "Do you install signage in Armstrong Creek and Geelong?", answer: "Yes. Signs N' Wraps designs, fabricates and installs business signage in Armstrong Creek, Geelong, the Surf Coast and across Melbourne, working with our Geelong-based signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Opening a restaurant or a new branch?", text: "Book a free signage consultation and see mockups on photos of your own shopfront before anything is made. We'll help you choose the right mix of illuminated letters, lightboxes and interior signs for your site and budget." },
  },
  {
    slug: "dans-seafood-outlet-williamstown-signage",
    title: "Dans Seafood Outlet: Bold Shopfront Signage for a New Williamstown Store",
    seoTitle: "Dans Seafood Outlet Williamstown Signage | Case Study",
    metaDescription: "Lightbox, ACP entrance sign and a 3.25 m printed frosted-glass graphic for Dans Seafood Outlet in Williamstown, delivered with partner brand QuickNeons.",
    summary: "Dans Seafood Outlet opened a new store at 6/73-83 Douglas Parade, Williamstown. Signs N' Wraps, through our partner brand QuickNeons, designed, printed and installed the full shopfront package. It included a 1500 x 600 mm lightbox, an 1800 x 600 mm ACP sign over the main entrance, a matching ACP sign over the rear entry and a 1410 x 3250 mm full-colour print on white frosted glass.",
    client: "Dans Seafood Outlet",
    industry: "Retail seafood",
    location: "6/73-83 Douglas Parade, Williamstown VIC 3016",
    service: "Site measure, design, mockups, print and installation",
    signageTypes: "Lightbox, 2 ACP signs, frosted-glass graphic",
    snapshot: [
      ["Client", "Dans Seafood Outlet"], ["Industry", "Retail seafood"], ["Location", "6/73-83 Douglas Parade, Williamstown VIC 3016"],
      ["Scope", "Lightbox, 2 ACP signs, frosted-glass graphic"], ["Print", "Full-colour (CMYK) on polymeric hi-tack vinyl with polymeric over-laminate"],
      ["Service", "Site measure, design, mockups, print and installation"],
    ],
    highlights: [["3.25 m", "frosted-glass graphic"], ["4 signs", "lightbox and ACP"], ["Williamstown", "seafood shop"]],
    published: "2026-11-24",
    partner: { name: "QuickNeons", url: "https://quickneons.com.au", label: "Delivered by", note: ", a Signs N' Wraps partner brand", logo: "quickneons" },
    category: "Commercial signage",
    tags: ["signs", "shopfronts", "printing"],
    services: ["Lightbox sign (1500 x 600 mm)", "Vinyl print on white frosted glass (1410 x 3250 mm)", "ACP vinyl print sign over main entrance (1800 x 600 mm)", "ACP vinyl print sign over rear entry", "Design, print and installation"],
    featured: { src: `${dan}/dans-seafood-outlet-williamstown-shopfront-signage.webp`, alt: "Dans Seafood Outlet shopfront in Williamstown with a lightbox and ACP sign over the entrance", width: 1448, height: 1086 },
    journey: {
      title: "How it started: from a logo to a finished shopfront",
      intro: "Dans Seafood Outlet found us on social media. After seeing our signage work there, they reached out and uploaded their logo on the QuickNeons website. From that one file, our team took the project all the way to finished, installed signage.",
      steps: [
        { label: "Found us on social media", text: "Dans saw our recent signage projects on our social media pages." },
        { label: "Uploaded their logo on QuickNeons", text: "They got in touch and uploaded their logo through the QuickNeons website to get started." },
        { label: "Logo turned into sign designs", text: "We measured the shop and turned the logo into a mockup of every sign, on photos of the real shopfront." },
        { label: "Printed and installed", text: "Once the mockups were approved, every sign was printed and installed: from just a logo to a fully branded shopfront." },
      ],
    },
    challenge: {
      title: "The challenge: turning an empty shop into a seafood destination",
      paragraphs: [
        "The Douglas Parade tenancy had been sitting empty, with a blank lightbox under the awning, a plain entrance and a bare frosted-glass panel on the side of the building. Dans Seafood Outlet needed customers to know, at a glance, that a fresh seafood shop had opened.",
        "The signage had to:",
      ],
      needs: ["catch people walking along Douglas Parade from both directions", "mark the main entrance clearly", "use the large side wall to tell people what Dans is about", "carry one strong look in Dans' navy, white and blue brand colours"],
      before: [
        { src: `${dan}/dans-seafood-williamstown-before-blank-lightbox.webp`, alt: "Blank lightbox under the awning at 6/73-83 Douglas Parade, Williamstown, before signage", width: 1600, height: 1200 },
        { src: `${dan}/dans-seafood-williamstown-before-shopfront-entrance.webp`, alt: "Empty shopfront entrance in Williamstown before Dans Seafood Outlet signage", width: 1600, height: 900 },
        { src: `${dan}/dans-seafood-williamstown-before-rear-entry-wall.webp`, alt: "Plain wall above the rear roller-door entry before Dans Seafood Outlet signage", width: 1600, height: 1200 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "After measuring the site, we prepared a mockup of every sign on photos of the actual shopfront, with exact dimensions, so the client could approve each one before printing.",
      text: ["The design uses Dans' bold navy and blue branding with the tuna logo. On the tall glass panel, we added the message that sums up the business: Fresh. Local. Sustainable. Premium Quality. From ocean to your table."],
      images: [
        { src: `${dan}/dans-seafood-lightbox-mockup-1500x600.webp`, alt: "Mockup of the Dans Seafood Outlet 1500 x 600 mm lightbox", ...mock },
        { src: `${dan}/dans-seafood-entrance-acp-sign-mockup-1800x600.webp`, alt: "Mockup of the Dans Seafood Outlet 1800 x 600 mm ACP sign over the main entrance", ...mock },
        { src: `${dan}/dans-seafood-frosted-glass-vinyl-mockup-1410x3250.webp`, alt: "Mockup of the Dans Seafood Outlet 1410 x 3250 mm print on white frosted glass", ...mock },
        { src: `${dan}/dans-seafood-rear-acp-sign-mockup.webp`, alt: "Mockup of the Dans Seafood Outlet ACP sign over the rear entry", ...mock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction"],
      rows: [
        ["Lightbox (under awning)", "1500 x 600 mm", "Lightbox with full-colour printed vinyl face"],
        ["Frosted-glass graphic (side wall)", "1410 x 3250 mm", "Full-colour vinyl print applied to white frosted glass"],
        ["Main entrance sign", "1800 x 600 mm", "ACP with full-colour vinyl print and laminate"],
        ["Rear entry sign", "Wide-format, to suit wall", "ACP with full-colour vinyl print and laminate"],
      ],
      note: "All prints use full-colour (CMYK) printing on polymeric hi-tack vinyl, finished with a polymeric over-laminate to protect against sun, rain and cleaning.",
    },
    result: {
      title: "The result: a shopfront that sells fresh seafood",
      paragraphs: ["Dans Seafood Outlet now stands out on Douglas Parade. The lightbox catches people walking under the awning, the ACP sign marks the entrance, and the 3.25 m frosted-glass graphic turns a plain side wall into a billboard for the business. Inside, the matching ACP sign over the rear entry keeps the brand consistent throughout."],
      after: [
        { src: `${dan}/dans-seafood-frosted-glass-vinyl-print-williamstown.webp`, alt: "Dans Seafood Outlet full-colour print on white frosted glass, Williamstown", width: 1086, height: 1448 },
        { src: `${dan}/dans-seafood-outlet-acp-sign-rear-entry.webp`, alt: "Dans Seafood Outlet ACP sign above the rear roller-door entry", width: 1448, height: 1086 },
      ],
    },
    // Approved by Abdo (confirmed 24 Nov 2026).
    quote: { text: "We needed the new shop to look the part from day one, and the team delivered. They measured everything, showed us mockups of every sign on photos of our shop, and the finished signs looked exactly like the designs. The big glass sign on the side gets noticed by everyone walking down Douglas Parade. Great service from start to finish, and I'd recommend them to any business opening a new store.", name: "Abdo Abawajii", role: "Dans Seafood Outlet", approved: true },
    why: {
      title: "Why this signage works for a retail food shop",
      points: [
        { label: "Seen from the footpath.", text: "The lightbox sticks out under the awning, where shoppers are already walking." },
        { label: "The message, not just the name.", text: "The glass graphic tells people what makes Dans different before they walk in." },
        { label: "Built to last.", text: "Laminated polymeric vinyl resists fading and handles regular cleaning, which matters for a food business." },
        { label: "Cost-effective impact.", text: "Printed ACP and vinyl deliver full-colour branding at a lower cost than fabricated letters, which suits a new store." },
      ],
    },
    partnerSection: {
      title: "Delivered with our partner brand, QuickNeons",
      paragraphs: ["This project was handled by QuickNeons, one of the Signs N' Wraps partner brands alongside Quick Signage and BannerGuru. Working as one group means every customer gets the right team for the job, with the same measure, mockup and installation process from start to finish."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What signage does a new retail shop need?", answer: "Most new shops need a main sign over the entrance, a projecting or lightbox sign that people can see while walking along the footpath, and window or glass graphics that say what the business sells. Dans Seafood Outlet in Williamstown used all three." },
      { question: "What is an ACP vinyl print sign?", answer: "An ACP vinyl print sign is an aluminium composite panel covered with a full-colour printed vinyl and a protective laminate. It is rigid, weatherproof and cost-effective, and it reproduces logos and photos in full colour." },
      { question: "Can you print signage onto frosted glass?", answer: "Yes. For Dans Seafood Outlet we printed a 1410 x 3250 mm full-colour graphic on hi-tack polymeric vinyl with a protective laminate and applied it to a white frosted glass panel, turning a blank side wall into a large branded billboard." },
      { question: "How do you make sure a sign fits before it is made?", answer: "We measure the site, then prepare a mockup of every sign on photos of the real shopfront with exact dimensions. The client approves the mockups before anything goes into production." },
      { question: "Do you install signage in Williamstown and Melbourne's west?", answer: "Yes. Williamstown is close to our Laverton North store, and we design, print and install business signage across Melbourne's west, working with our partner brands QuickNeons and Quick Signage." },
    ],
    reels: [],
    cta: { title: "Opening a new shop?", text: "Book a free signage consultation and see mockups of your signs on photos of your own shopfront before anything is made." },
  },
  {
    slug: "southern-services-group-byd-shark-6-ute-fleet-graphics",
    title: "Southern Services Group: Fleet Graphics for Three BYD Shark 6 Utes",
    seoTitle: "BYD Shark 6 Ute Fleet Graphics | Southern Services Case Study",
    metaDescription: "Door logos, icon graphics and tailgate decals for Southern Services Group's three BYD Shark 6 utes, for a repeat customer in Melbourne's west.",
    summary: "Southern Services Group, an electrical contracting company and repeat customer, added three new BYD Shark 6 utes to its fleet. Signs N' Wraps and our signage partner Quick Signage branded all three with 1400 x 375 mm door logos, 350 x 350 mm icon graphics and the company's safety slogan, \"Work Safe, Home Safe, Everyday.\", on every tailgate.",
    client: "Southern Services Group",
    industry: "Electrical contracting",
    location: "Melbourne, VIC",
    service: "Design, mockups, print and installation",
    signageTypes: "Door logos, icon graphics, tailgate slogan decals",
    snapshot: [
      ["Client", "Southern Services Group (southernsg.com.au)"], ["Industry", "Electrical contracting"], ["Vehicles", "3 x BYD Shark 6 utes"],
      ["Graphics", "Door logos, icon graphics, tailgate slogan decals"], ["Material", "Full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate"],
      ["Service", "Design, mockups, print and installation"],
    ],
    highlights: [["3 utes", "BYD Shark 6"], ["11 graphics", "doors, quarters, tailgates"], ["Repeat", "fleet customer"]],
    published: "2026-11-24",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Vehicle wraps",
    tags: ["wraps", "vehicle-wraps", "fleet"],
    services: ["Door logo graphics (1400 x 375 mm)", "Icon graphics (350 x 350 mm)", "Tailgate safety slogan decals (950 x 60 mm)", "Design, print and installation"],
    heroPosition: "center 75%",
    featured: { src: `${ssg}/southern-services-group-byd-shark-6-fleet-graphics.webp`, alt: "Southern Services Group BYD Shark 6 utes with door logos, icon graphics and tailgate decals", width: 1600, height: 1200 },
    challenge: {
      title: "The challenge: three new utes, one recognisable fleet",
      paragraphs: [
        "Southern Services Group provides electrical installations, high-voltage infrastructure, communications and maintenance across Melbourne and regional Victoria. Their utes are on the road and on job sites every day, so every vehicle works as a moving billboard.",
        "When they added three brand-new, plain white BYD Shark 6 utes, Southern Services came back to us because we already knew their brand. The new utes needed to:",
      ],
      needs: ["match the look of the rest of the fleet", "show the company name clearly on both sides", "carry the company's safety message to drivers behind them", "be on the road quickly, without a full wrap"],
      before: [
        { src: `${ssg}/byd-shark-6-ute-before-signage-side.webp`, alt: "Plain white BYD Shark 6 ute before fleet signage", width: 1448, height: 1086 },
        { src: `${ssg}/southern-services-group-byd-shark-6-fleet-before-graphics.webp`, alt: "Three new BYD Shark 6 utes for Southern Services Group before graphics", width: 1448, height: 1086 },
        { src: `${ssg}/byd-shark-6-tailgate-before-signage.webp`, alt: "BYD Shark 6 tailgate before signage", width: 1448, height: 1086 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We prepared a mockup for each ute showing exactly where every graphic would go and its size. Utes 1 and 2 received matching door logos and tailgate slogans. Ute 3 also received the Southern Services icon on each rear quarter panel for extra visibility.",
      images: [
        { src: `${ssg}/southern-services-group-ute-signage-mockup-utes-1-2.webp`, alt: "Ute signage mockup for Southern Services Group utes 1 and 2", width: 1600, height: 1131 },
        { src: `${ssg}/southern-services-group-ute-signage-mockup-ute-3.webp`, alt: "Ute signage mockup for Southern Services Group ute 3 with icon graphics", width: 1600, height: 1131 },
      ],
    },
    specs: {
      title: "Graphics specifications",
      columns: ["Graphic", "Size (W x H)", "Placement", "Quantity"],
      rows: [
        ["\"Southern Services Group\" door logo", "1400 x 375 mm", "Both sides, all 3 utes", "6"],
        ["Southern Services icon", "350 x 350 mm", "Both rear quarters, ute 3", "2"],
        ["\"Work Safe, Home Safe, Everyday.\" slogan", "950 x 60 mm", "Tailgate, all 3 utes", "3"],
      ],
      note: "All graphics are printed in full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, so they handle sun, rain and regular washing.",
    },
    result: {
      title: "The result: a fleet that looks like one team",
      paragraphs: ["All three BYD Shark 6 utes now carry the Southern Services Group brand clearly on both sides, and the tailgate slogan reminds everyone behind them of the company's safety-first values. With white utes and clean navy and blue graphics, the fleet looks professional on every job site and road across Melbourne."],
      after: [
        { src: `${ssg}/southern-services-group-ute-door-logo-signage.webp`, alt: "Southern Services Group logo on the door of a BYD Shark 6 ute", width: 1600, height: 1200 },
        { src: `${ssg}/byd-shark-6-tailgate-decal-work-safe-home-safe.webp`, alt: "Work Safe, Home Safe, Everyday tailgate decal on a BYD Shark 6", width: 1600, height: 1200 },
      ],
    },
    // DRAFT in the source file: hidden until Sam approves it (then set approved: true).
    quote: { text: "We've used the team before, so when our three new BYD Shark 6 utes arrived, we knew who to call. They already had our artwork, showed us a mockup for each ute, and had them branded and back on the road quickly. The graphics match the rest of our fleet perfectly and look sharp on site. Easy to deal with and great quality every time.", name: "Sam Sherwood", role: "Manager, Southern Services Group", approved: false },
    why: {
      title: "Why ute signage works for trade businesses",
      points: [
        { label: "Advertising every day.", text: "A branded ute is seen by other drivers, neighbours and clients on every job." },
        { label: "Instant trust on site.", text: "A clearly signed vehicle tells clients the right contractor has arrived." },
        { label: "Values on show.", text: "A safety slogan on the tailgate tells the public what the business stands for." },
        { label: "Easy to expand.", text: "With artwork and sizes on file, new vehicles can be matched to the fleet quickly." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Southern Services Group, the two teams worked together on the mockups, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Can you put signage on a BYD Shark 6?", answer: "Yes. For Southern Services Group we branded three BYD Shark 6 utes with 1400 x 375 mm door logos, 350 x 350 mm icon graphics and 950 x 60 mm tailgate decals, sized to suit the Shark 6's doors and tailgate." },
      { question: "What is the difference between ute signage and a full wrap?", answer: "Ute signage, also called decals or part graphics, places logos and text on key panels such as the doors and tailgate. A full wrap covers the whole vehicle in printed or coloured film. Signage costs less and suits white work vehicles; a full wrap changes the vehicle's whole look." },
      { question: "How do you keep a work fleet looking consistent?", answer: "We keep each client's artwork and graphic sizes on file and prepare a mockup for every vehicle. When a business adds new vehicles, the graphics match the rest of the fleet exactly, even when the vehicle model changes." },
      { question: "What material is used for vehicle logos and decals?", answer: "Southern Services Group's graphics are printed in full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, which protects them from sun, weather and washing." },
      { question: "Do you do fleet graphics in Melbourne's west?", answer: "Yes. Signs N' Wraps designs and installs vehicle signage and wraps from our Laverton North store, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Need your work vehicles branded?", text: "Whether it's one ute or a whole fleet, book a free consultation and see mockups of your graphics on your own vehicles before anything is printed." },
  },
  {
    slug: "a-class-fencing-toyota-hilux-ute-signage",
    title: "A Class Fencing Solution: Ute Signage That Works as a Mobile Billboard",
    seoTitle: "Toyota Hilux Ute Signage | A Class Fencing Case Study",
    metaDescription: "Door and bonnet signage on a new Toyota Hilux tray ute for A Class Fencing Solution, a long-time client whose fleet and shopfronts we've branded.",
    summary: "A Class Fencing Solution, a long-time client based in Ravenhall, added a new Toyota Hilux single cab tray ute to its fleet. Signs N' Wraps and our signage partner Quick Signage branded it with door signage on both sides, featuring the logo, the \"Trusted Name in Quality\" tagline, phone numbers and email, plus a bonnet logo decal. We've also branded A Class Fencing's fleet and shopfront signage in Geelong and Ravenhall, so the new ute matches everything else the business owns.",
    client: "A Class Fencing Solution",
    industry: "Fencing and gates",
    location: "Ravenhall, VIC",
    service: "Measure, design, print and installation",
    signageTypes: "Door signage (both sides), bonnet logo",
    snapshot: [
      ["Client", "A Class Fencing Solution (aclassfencingsolution.com.au)"], ["Related business", "A Class Building Materials (aclassbuildingmaterials.com.au)"], ["Industry", "Fencing and gates"],
      ["Vehicle", "Toyota Hilux single cab tray ute"], ["Graphics", "Door signage (both sides), bonnet logo"], ["Service", "Measure, design, print and installation"],
      ["Relationship", "Long-time client: fleet and shopfront signage in Geelong and Ravenhall"],
    ],
    highlights: [["Toyota Hilux", "tray ute signage"], ["Doors + bonnet", "logo and contact details"], ["Long-time", "fleet & shopfront client"]],
    published: "2026-11-24",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Vehicle wraps",
    tags: ["wraps", "vehicle-wraps", "fleet"],
    services: ["Door signage with logo, tagline and contact details (both sides)", "Bonnet logo decal", "Design, print and installation"],
    featured: { src: `${acl}/a-class-fencing-toyota-hilux-ute-signage-side.webp`, alt: "A Class Fencing Solution Toyota Hilux tray ute with door signage, logo and contact details", width: 900, height: 1600 },
    heroPosition: "center 45%",
    challenge: {
      title: "Why vehicle signage matters for a trade business",
      paragraphs: [
        "For a fencing company, the ute is the most visible thing the business owns. It is on the road every day, parked outside clients' homes for hours, and seen by every neighbour who might need a new fence or gate next.",
        "A Class Fencing Solution installs residential, commercial and industrial fencing, gates, landscaping and retaining walls across Victoria. When a brand-new, plain white Hilux joined the fleet, it was a missed opportunity until it carried the brand. The goal was simple: turn the new ute into a mobile billboard that generates calls.",
      ],
      needs: [],
      before: [
        { src: `${acl}/new-toyota-hilux-tray-ute-before-signage.webp`, alt: "New Toyota Hilux tray ute before vehicle signage", width: 1600, height: 1200 },
        { src: `${acl}/toyota-hilux-door-before-vehicle-signage.webp`, alt: "Plain Toyota Hilux door before signage", width: 341, height: 453 },
        { src: `${acl}/toyota-hilux-tray-ute-rear-before-signage.webp`, alt: "Rear of the new Toyota Hilux tray ute before signage", width: 556, height: 413 },
      ],
    },
    design: {
      title: "Design: everything a customer needs, at a glance",
      intro: "We measured the Hilux's doors and bonnet first, so every graphic would sit neatly around the door handles, the HILUX badge and the body lines. The layout follows the rules that make ute signage work:",
      points: [
        { label: "Logo and name first", text: "the red and grey A Class Fencing Solution logo is big enough to read from across the road." },
        { label: "Trust message", text: "the \"Trusted Name in Quality\" tagline sits on a dark banner for contrast." },
        { label: "Two ways to call", text: "the office number (03 8375 1800) and mobile (0406 200 002) in large red figures." },
        { label: "Email for quotes", text: "info@aclassfencingsolution.com.au underneath." },
        { label: "Bonnet logo", text: "visible from the front, in other drivers' mirrors and when the ute is parked nose-out on site." },
      ],
      image: { src: `${acl}/measuring-toyota-hilux-bonnet-for-decal.webp`, alt: "Measuring the Toyota Hilux bonnet for the logo decal", width: 349, height: 463 },
    },
    installation: {
      title: "Installation",
      paragraphs: ["Our installers applied every graphic by hand, using a squeegee to lay the vinyl smooth and bubble-free across the door panels and bonnet."],
      image: { src: `${acl}/vehicle-signage-installation-squeegee-a-class-fencing.webp`, alt: "Applying vinyl contact details to the Hilux door with a squeegee", width: 900, height: 1600 },
      video: { src: `${acl}/a-class-fencing-ute-signage-installation-video.mp4`, poster: `${acl}/a-class-fencing-ute-signage-installation-video-poster.webp`, title: "Installing ute signage on a Toyota Hilux for A Class Fencing", description: "Vinyl contact details being applied to the door of A Class Fencing Solution's new Toyota Hilux tray ute.", width: 720, height: 1280, duration: "PT16S", uploadDate: "2026-11-24" },
    },
    result: {
      title: "The result: a new ute that sells fences",
      paragraphs: ["The new Hilux now carries the A Class Fencing brand on both sides and across the bonnet. Every job it drives to, every street it parks in and every set of traffic lights it stops at is now a chance to win the next customer."],
      after: [
        { src: `${acl}/a-class-fencing-hilux-door-signage-close-up.webp`, alt: "Close-up of A Class Fencing Solution door signage on a Toyota Hilux", width: 900, height: 1600 },
        { src: `${acl}/a-class-fencing-hilux-bonnet-logo-decal.webp`, alt: "A Class Fencing logo decal on the Toyota Hilux bonnet", width: 900, height: 1600 },
        { src: `${acl}/a-class-fencing-branded-hilux-ute-front-angle.webp`, alt: "Branded A Class Fencing Toyota Hilux from the front angle", width: 900, height: 1600 },
        { src: `${acl}/a-class-fencing-hilux-bonnet-graphic-angle.webp`, alt: "A Class Fencing bonnet graphic on the Toyota Hilux, side angle", width: 900, height: 1600 },
      ],
      video: { src: `${acl}/a-class-fencing-branded-hilux-video.mp4`, poster: `${acl}/a-class-fencing-branded-hilux-video-poster.webp`, title: "A Class Fencing Toyota Hilux with finished vehicle signage", description: "Walk-around of A Class Fencing Solution's Toyota Hilux tray ute with door signage and bonnet logo.", width: 720, height: 1280, duration: "PT8S", uploadDate: "2026-11-24" },
    },
    relationship: {
      title: "A long-term signage partner",
      intro: "A Class Fencing Solution has trusted us with its branding for years. Beyond this ute, we've delivered:",
      items: [{ label: "Fleet signage", text: "across their work vehicles" }, { label: "Shopfront signage", text: "for their Geelong location" }, { label: "Shopfront signage", text: "for their Ravenhall premises" }],
      outro: "Because we keep their artwork, colours and sizes on file, every new vehicle can be matched to the rest of the fleet quickly, with no need to start the design from scratch.",
    },
    why: {
      title: "5 reasons to put signage on your work ute",
      points: [
        { label: "It advertises 24/7.", text: "Your ute promotes your business while you're driving, working and even when it's parked at home." },
        { label: "One-off cost, years of exposure.", text: "Unlike paid ads, you pay once and quality vinyl signage keeps working for years." },
        { label: "Local reach where you work.", text: "Your ute is seen by homeowners and businesses in the exact suburbs you service." },
        { label: "Instant credibility.", text: "A professionally signed vehicle tells clients you're an established, trustworthy business." },
        { label: "Easy to call.", text: "Large phone numbers mean people can call while they're still looking at your ute." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. Together we have looked after A Class Fencing Solution's fleet and shopfront signage in both Geelong and Melbourne's west."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Is ute signage worth it for a small business?", answer: "Yes. A signed ute advertises your business everywhere it goes: on the road, parked at job sites and outside your clients' homes. Unlike online ads, you pay once and the signage keeps working every day for years." },
      { question: "What should go on a work ute?", answer: "Keep it simple: your logo, what you do, a phone number and a website or email, in large, high-contrast text that can be read from a distance. A bonnet logo adds visibility from the front, in mirrors and when parked nose-out." },
      { question: "Can you put signage on a new Toyota Hilux?", answer: "Yes. For A Class Fencing Solution we branded a new Toyota Hilux tray ute with door signage on both sides and a bonnet logo. We measure each panel first so the graphics sit neatly around the door handles, badges and body lines." },
      { question: "How long does it take to put signage on a ute?", answer: "Door and bonnet signage on a single ute is usually fitted within a day once the artwork is approved, so the vehicle is back at work quickly. Larger graphics, part wraps and full wraps take longer." },
      { question: "Do you do vehicle signage in Melbourne's west and Geelong?", answer: "Yes. Signs N' Wraps designs and installs vehicle signage, fleet graphics and wraps from our Laverton North store, close to Ravenhall, and in Geelong with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Turn your ute into a mobile billboard", text: "Whether it's one new ute or your whole fleet, book a free consultation. We'll measure your vehicle and show you a mockup of your signage before anything is printed." },
  },
  {
    slug: "country-kids-learning-center-ravenhall-signage",
    title: "Country Kids Learning Center: Welcoming Signage for a Ravenhall Early Learning Centre",
    seoTitle: "Childcare Centre Signage Ravenhall | Country Kids Case Study",
    metaDescription: "A 7.35 m ACP building sign, gate and fence panels and a 3D reception logo for Country Kids Learning Center, a not-for-profit early learning centre in Ravenhall.",
    summary: "Country Kids Learning Center is a not-for-profit early learning centre at 3 Nexus Street, Ravenhall, caring for children from 6 weeks to 6 years. Signs N' Wraps and our signage partner Quick Signage delivered four signs: a 7350 x 1200 mm ACP building sign, a 480 x 1200 mm information panel on the timber fence, a 970 x 500 mm gate sign and a 2400 x 580 mm 3D raised PVC logo on the reception counter.",
    client: "Country Kids Learning Center",
    industry: "Early childhood education and care (not-for-profit)",
    location: "3 Nexus Street, Ravenhall VIC 3023",
    service: "Design, mockups, print and installation",
    signageTypes: "ACP building sign, fence panel and gate sign; 3D raised PVC reception logo",
    snapshot: [
      ["Client", "Country Kids Learning Center"], ["Industry", "Early childhood education and care (not-for-profit)"], ["Location", "3 Nexus Street, Ravenhall VIC 3023"],
      ["Scope", "Building sign, fence panel, gate sign, reception logo"], ["Materials", "ACP with full-colour print and laminate; 16 mm raised PVC"],
      ["Service", "Design, mockups, print and installation"],
    ],
    highlights: [["7.35 m", "ACP building sign"], ["4", "signs, inside and out"], ["Ravenhall", "not-for-profit early learning centre"]],
    published: "2026-11-30",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "printing"],
    services: ["ACP building sign (7350 x 1200 mm)", "ACP information panel on fence (480 x 1200 mm)", "ACP gate sign (970 x 500 mm)", "3D raised PVC reception logo (2400 x 580 mm)", "Design, print and installation"],
    featured: { src: `${ck}/country-kids-learning-center-ravenhall-acp-building-sign.webp`, alt: "Country Kids Learning Center ACP building sign on the facade of the Ravenhall early learning centre", width: 1600, height: 1200 },
    heroPosition: "center 40%",
    challenge: {
      title: "The challenge: helping families find, and feel at home in, a new centre",
      paragraphs: [
        "Country Kids offers long day care and funded kinder across seven rooms, with a strong focus on connection to Country and the belief that every child belongs.",
        "The centre's building was a large, plain white wall facing the car park, with no name on it. Inside, the navy reception counter was the first thing families saw, but it carried no branding. Country Kids needed signage that would:",
      ],
      needs: ["tell families and passers-by exactly where the centre is", "welcome parents at the gate with the centre's name and contact details", "share the centre's quality commitments with families", "make the reception feel warm, branded and professional"],
      before: [
        { src: `${ck}/country-kids-ravenhall-blank-building-wall-before-signage.webp`, alt: "Blank white wall of the Country Kids building in Ravenhall before signage", width: 1115, height: 1411 },
        { src: `${ck}/country-kids-reception-counter-before-3d-logo.webp`, alt: "Navy reception counter at Country Kids before the 3D logo was added", width: 966, height: 550 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We prepared a mockup for every sign on photos of the real site, so the team could see each one in place before anything was made. Every design uses the Country Kids royal blue and white branding, with the \"CK\" logo and playful children's figures.",
      images: [
        { src: `${ck}/country-kids-acp-wall-sign-mockup-7350x1200.webp`, alt: "Mockup of the 7350 x 1200 mm Country Kids ACP building sign", ...mock },
        { src: `${ck}/country-kids-acp-fence-panel-mockup-480x1200.webp`, alt: "Mockup of the 480 x 1200 mm Country Kids information panel on the timber fence", ...mock },
        { src: `${ck}/country-kids-gate-sign-mockup-970x500.webp`, alt: "Mockup of the 970 x 500 mm Country Kids gate sign", ...mock },
        { src: `${ck}/country-kids-3d-pvc-reception-logo-mockup.webp`, alt: "Mockup of the 3D PVC Country Kids logo on the reception counter", ...mock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction", "Location"],
      rows: [
        ["Building sign", "7350 x 1200 mm", "ACP, full-colour print with laminate", "Main building wall, facing the car park"],
        ["Information panel", "480 x 1200 mm", "ACP, full-colour print with laminate", "Timber slat fence at the entrance"],
        ["Gate sign", "970 x 500 mm", "ACP, full-colour print with laminate", "Entry gate"],
        ["Reception logo", "2400 x 580 mm", "16 mm raised PVC, full-colour print with laminate", "Front of reception counter"],
      ],
      note: "All prints are full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, so the signs stay bright through Melbourne's sun and rain.",
    },
    result: {
      title: "The result: a centre families can find and feel welcome in",
      paragraphs: ["The 7.35 m building sign now names Country Kids Learning Center and its not-for-profit kindergarten across the full width of the wall. The gate sign shows the centre's name, address and contact details. The fence panel lists the centre's commitments to families, from children's health and safety to collaborative partnerships with families and communities. Inside, the white 3D logo stands out sharply against the navy reception counter."],
      after: [
        { src: `${ck}/country-kids-ravenhall-gate-sign.webp`, alt: "Country Kids Learning Center gate sign with address and contact details", width: 1600, height: 1200 },
        { src: `${ck}/childcare-centre-acp-information-sign-ravenhall.webp`, alt: "Country Kids information panel on the timber fence listing the centre's quality commitments", width: 1200, height: 1600 },
        { src: `${ck}/country-kids-3d-reception-counter-logo.webp`, alt: "White 3D raised PVC Country Kids logo on the navy reception counter", width: 1209, height: 670 },
      ],
    },
    // Draft: waiting for Shveta's approval before it appears on the site.
    quote: { text: "Our building had no name on it, and families sometimes struggled to find us. The team showed us mockups of every sign on photos of our centre, so we knew exactly what we were getting. Now the big sign is the first thing parents see, and the 3D logo makes our reception feel welcoming and professional. Friendly, easy to work with, and the quality is excellent.", name: "Shveta Sharma", role: "Manager, Country Kids Learning Center", approved: false },
    why: {
      title: "Why this signage works for a childcare centre",
      points: [
        { label: "Easy to find.", text: "A large building sign helps new families and visitors find the centre the first time." },
        { label: "Information at the gate.", text: "Parents see the centre's details and values before they walk in." },
        { label: "A welcoming first impression.", text: "A branded reception tells families the centre is professional and cared for." },
        { label: "Built for a child-safe site.", text: "Flat ACP panels and raised PVC are durable, with no exposed hardware at child height." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Country Kids Learning Center, the two teams worked together on the mockups, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What signage does a childcare centre need?", answer: "Most childcare centres and kindergartens need a large building sign families can see from the street and car park, a sign at the gate or entrance with the address and contact details, information panels for parents, and branded signage inside, such as a reception logo." },
      { question: "What is the best material for outdoor childcare signs?", answer: "ACP (aluminium composite panel) with a full-colour printed vinyl and protective laminate is a popular choice. It is rigid, weatherproof, has no sharp edges once finished, and keeps colours bright for years. Country Kids Learning Center's outdoor signs all use this build." },
      { question: "What is a 3D PVC reception logo?", answer: "A 3D PVC logo is cut from solid PVC sheet and fixed to the wall or counter so it stands out from the surface. Country Kids' reception logo is 16 mm raised PVC, 2400 mm wide and 580 mm high, on the front of the navy reception counter." },
      { question: "Do you make signage for not-for-profit organisations?", answer: "Yes. We work with not-for-profits, schools, kindergartens and community organisations, and we show mockups of every sign on photos of the real site so the budget goes exactly where it has the most impact." },
      { question: "Do you install signage in Ravenhall and Melbourne's west?", answer: "Yes. Ravenhall is close to our Laverton North store, and we design, print and install signage across Melbourne's west, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Opening or rebranding a childcare centre?", text: "Book a free signage consultation and see mockups of every sign on photos of your own centre before anything is made." },
  },
  {
    slug: "feelgood-australia-laverton-north-building-sign",
    title: "Feelgood Australia: A Locally Made Building Sign, Backed by a 5-Year Written Warranty",
    seoTitle: "Warehouse Building Sign Laverton North | 5-Year Warranty",
    metaDescription: "A 5 x 2 m ACP building sign with 3D PVC letters for Feelgood Australia in Laverton North. Made locally and backed by our 5-year written warranty.",
    summary: "Feelgood Australia needed a building sign for its warehouse at Factory 4, 32/34 Little Boundary Road, Laverton North. Signs N' Wraps and our signage partner Quick Signage designed, manufactured and installed a 5000 x 2000 mm ACP sign with 3D raised letters in 20 mm PVC, colour-matched to the Feelgood brand. The sign is made locally and backed by our 5-year written warranty.",
    client: "Feelgood Australia",
    industry: "Wellness and home products",
    location: "Factory 4, 32/34 Little Boundary Road, Laverton North VIC 3026",
    service: "Design, mockup, local manufacture and installation",
    signageTypes: "ACP panel with 3D raised PVC letters",
    snapshot: [
      ["Client", "Feelgood Australia"], ["Industry", "Wellness and home products"], ["Location", "Factory 4, 32/34 Little Boundary Road, Laverton North VIC 3026"],
      ["Sign", "5000 x 2000 mm ACP panel with 3D raised PVC letters"], ["Warranty", "5-year written warranty"],
      ["Service", "Design, mockup, local manufacture and installation"],
    ],
    highlights: [["5 x 2 m", "ACP building sign"], ["5-year", "written warranty"], ["Laverton North", "warehouse"]],
    published: "2026-11-30",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage"],
    services: ["ACP building sign (5000 x 2000 mm)", "3D raised 20 mm PVC letters", "Design, manufacture and installation"],
    featured: { src: `${fg}/feelgood-australia-3d-pvc-letter-sign-laverton-north.webp`, alt: "Feelgood Australia 3D PVC letter sign on an ACP panel on a Laverton North warehouse", width: 1600, height: 1200 },
    heroPosition: "center 55%",
    promise: {
      badge: "5-year written warranty",
      title: "5-year written warranty, with local support",
      intro: "Every business wants a sign that lasts. For Feelgood Australia, we put that promise in writing.",
      points: [
        { label: "5-year written warranty", text: "on the building sign." },
        { label: "Made locally.", text: "We manufacture our signs ourselves, not overseas, so we control the materials and the quality." },
        { label: "Support close by.", text: "If the sign ever needs attention, our team can inspect, repair or replace parts quickly, without waiting on an overseas supplier." },
        { label: "Neighbours, literally.", text: "Feelgood Australia is in Laverton North, the same suburb as our store." },
      ],
    },
    challenge: {
      title: "The challenge: a big wall and no name",
      paragraphs: [
        "Feelgood Australia makes wheat heat bags, microwavable plush animals, eye masks and hot water bottles for home and travel. Their Laverton North warehouse is a tall, grey tilt-up building, and its facade had no branding at all. Visitors, couriers and drivers had no easy way to spot the business from the road.",
        "Feelgood needed a sign that would:",
      ],
      needs: ["clearly name the business from the street and car park", "match the brand's soft, warm colours exactly", "suit the tilt-up concrete panels of the building", "last for years without fading or failing"],
      before: [
        { src: `${fg}/feelgood-australia-laverton-north-warehouse-before-signage.webp`, alt: "Feelgood Australia's Laverton North warehouse before signage", width: 1448, height: 1086 },
        { src: `${fg}/feelgood-australia-blank-facade-close-up-before-sign.webp`, alt: "Blank tilt-up facade of the Feelgood Australia warehouse before the sign", width: 1448, height: 1086 },
      ],
    },
    mockups: {
      title: "Design and mockup",
      intro: "We measured the facade and prepared a detailed mockup showing the sign's exact size and layout before anything was made. The \"FEELGOOD\" lettering spans 4110 mm at 388 mm high, with \"AUSTRALIA\" underneath at 1845 mm wide and 145 mm high, centred on a 5000 x 2000 mm panel.",
      images: [{ src: `${fg}/feelgood-australia-3d-sign-mockup-5000x2000.webp`, alt: "Mockup of the 5000 x 2000 mm Feelgood Australia 3D sign with letter sizes", ...mock }],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Detail", "Specification"],
      rows: [
        ["Overall size", "5000 mm (W) x 2000 mm (H)"],
        ["Background", "ACP panel with vinyl, colour code C4 M4 Y7 K0"],
        ["Letters", "3D raised, 20 mm black PVC"],
        ["Letter faces", "Covered in vinyl, colour code 4975C"],
        ["\"FEELGOOD\" lettering", "4110 mm wide x 388 mm high"],
        ["\"AUSTRALIA\" lettering", "1845 mm wide x 145 mm high"],
        ["Illumination", "Non-illuminated"],
        ["Warranty", "5-year written warranty"],
      ],
    },
    production: {
      title: "Local manufacture and installation",
      intro: "The sign was made locally. We cut the letters from 20 mm black PVC, covered their faces in colour-matched vinyl and mounted them on the ACP panel, which was wrapped in vinyl matched to the Feelgood brand colour. The black PVC edges give each letter a crisp outline and real depth.",
      paragraphs: ["Our team then installed the sign high on the tilt-up facade, centred between the building's recessed panels."],
    },
    result: {
      title: "The result: a warehouse that's easy to find",
      paragraphs: ["Feelgood Australia's warehouse now carries its name clearly across the front of the building. The warm, off-white panel stands out against the grey concrete, and the raised letters read cleanly from the street. Because the sign is made locally and covered by a 5-year written warranty, Feelgood knows exactly who to call if it ever needs attention."],
      after: [
        { src: `${fg}/feelgood-australia-warehouse-building-sign.webp`, alt: "Feelgood Australia warehouse building sign in Laverton North", width: 1600, height: 1200 },
        { src: `${fg}/feelgood-australia-acp-sign-3d-letters-close-up.webp`, alt: "Close-up of Feelgood Australia 3D PVC letters on an ACP panel", width: 1600, height: 1200 },
      ],
    },
    // Draft: waiting for Frank's approval before it appears on the site.
    quote: { text: "We wanted a sign that looked right and would last. The team showed us a mockup with every measurement, matched our brand colours exactly and installed it without any fuss. Knowing it's made locally and backed by a 5-year written warranty gives us real peace of mind, and they're just down the road if we ever need them.", name: "Frank Fotia", role: "Operations Manager, Feelgood Australia", approved: false },
    why: {
      title: "Why a locally made sign with a warranty matters",
      points: [
        { label: "Peace of mind in writing.", text: "A 5-year written warranty means you know exactly what's covered." },
        { label: "Faster support.", text: "Local manufacture means repairs and replacement parts don't depend on overseas shipping." },
        { label: "Quality you can trace.", text: "We choose the materials and build the sign ourselves." },
        { label: "Easy to expand.", text: "If you add another site, we can match your existing sign exactly." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Feelgood Australia, the two teams worked together on the mockup, manufacture and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Do your signs come with a warranty?", answer: "Yes. Feelgood Australia's building sign is covered by a 5-year written warranty. Because we manufacture locally, if anything ever needs attention we can inspect it, repair it or replace parts quickly, without waiting on an overseas supplier." },
      { question: "Why choose a locally made sign?", answer: "A locally made sign is built to suit Melbourne's weather, made from materials we know, and supported by a team that can come back to site. If you ever need a repair, a new panel or a matching sign for another site, the people who made it are close by." },
      { question: "What is the best sign for a warehouse or factory?", answer: "For most warehouses, a large ACP panel with raised 3D letters works well. The panel gives a clean, high-contrast background on a concrete or tilt-up wall, and the raised letters add depth so the name reads clearly from the street and car park." },
      { question: "Can you match a sign to our exact brand colours?", answer: "Yes. For Feelgood Australia we matched the panel to colour code C4 M4 Y7 K0 and covered the faces of the 20 mm black PVC letters in vinyl matched to colour 4975C, so the sign matches their brand exactly." },
      { question: "Do you install building signage in Laverton North?", answer: "Yes. Our store is in Laverton North, so we design, manufacture and install building signage for warehouses and businesses across Laverton North and Melbourne's west, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Want a sign that's built to last?", text: "Book a free signage consultation. We'll measure your building, show you a mockup and give you a locally made sign backed by a written warranty." },
  },
  {
    slug: "sensormine-ute-signage-qr-code",
    title: "SensorMine: Ute Signage with a QR Code That Works as a Lead Generator",
    seoTitle: "Ute Signage with QR Code | SensorMine Case Study",
    metaDescription: "Bonnet logo, door logos and QR code tray graphics for SensorMine's dual cab ute. Vehicle signage that turns every street into a lead for a tech company.",
    summary: "SensorMine, an industrial IoT technology company, needed its new white dual cab ute to promote the brand on the road and on site. Signs N' Wraps and our signage partner Quick Signage branded it with an 850 x 130 mm bonnet logo, 1250 x 190 mm logos across both sides' doors, and 700 x 290 mm tray-side graphics with the SensorMine.io website and a scannable QR code.",
    client: "SensorMine",
    industry: "Industrial IoT technology",
    location: "Melbourne, VIC",
    service: "Layout planning, mockups, print and installation",
    signageTypes: "Bonnet logo, door logos, tray-side website and QR code",
    snapshot: [
      ["Client", "SensorMine (sensormine.io)"], ["Industry", "Industrial IoT technology"], ["Vehicle", "White dual cab ute"],
      ["Graphics", "Bonnet logo, door logos, tray-side website and QR code"], ["Material", "Full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate"],
      ["Service", "Layout planning, mockups, print and installation"],
    ],
    highlights: [["QR code", "scan-to-website tray graphics"], ["5 graphics", "bonnet, doors, tray"], ["Tech brand", "industrial IoT"]],
    published: "2026-12-07",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Vehicle wraps",
    tags: ["wraps", "vehicle-wraps", "fleet"],
    services: ["Front bonnet logo (850 x 130 mm) x 1", "Door logos (1250 x 190 mm) x 2", "Tray side logo, website and QR code (700 x 290 mm) x 2", "Design, print and installation"],
    featured: { src: `${sm}/sensormine-ute-door-logo-signage.webp`, alt: "SensorMine logo across the doors of a white dual cab ute", width: 1600, height: 1200 },
    heroPosition: "center 60%",
    challenge: {
      title: "The challenge: a tech brand on a work vehicle",
      paragraphs: [
        "SensorMine provides an AI-enabled industrial IoT platform that connects sensors, cameras and business systems, serving industries such as rail, transport, mining, water utilities and agriculture. Their team travels to sites where potential clients see the vehicle every day.",
        "The goal was a clean, modern look that matched a technology brand, while still working hard as advertising. The ute needed to:",
      ],
      needs: ["be recognisable from a distance, from the front and both sides", "send people straight to the SensorMine website", "look sharp and professional, not cluttered", "stay readable and scannable for years"],
      before: [{ src: `${sm}/sensormine-white-dual-cab-ute-before-signage.webp`, alt: "White dual cab ute before SensorMine vehicle signage", width: 1330, height: 1182 }],
    },
    design: {
      title: "Design: three zones, three jobs",
      intro: "We planned the layout around how people actually see a ute.",
      points: [
        { label: "Bonnet logo (850 x 130 mm)", text: "seen head-on and in other drivers' rear-view mirrors." },
        { label: "Door logos (1250 x 190 mm, both sides)", text: "the largest graphics, readable from across the road or car park." },
        { label: "Tray-side website and QR code (700 x 290 mm, both sides)", text: "placed at the back, where people stand close to a parked vehicle and can scan with their phone." },
      ],
      finish: "Keeping the QR code off the doors was deliberate. A QR code only works when someone is close enough to scan it, so it belongs where people walk past, not where they only see the vehicle in passing.",
    },
    mockups: {
      title: "Mockups for every graphic",
      intro: "We started with a layout plan for the whole ute, then a mockup for each graphic with its exact size and position, so SensorMine signed off every piece before anything was printed.",
      images: [
        { src: `${sm}/sensormine-ute-signage-layout-plan.webp`, alt: "SensorMine ute signage layout plan showing door, tray and bonnet graphics", width: 703, height: 625 },
        { src: `${sm}/sensormine-front-bonnet-logo-mockup-850x130.webp`, alt: "Mockup of the 850 x 130 mm SensorMine front bonnet logo", ...mock },
        { src: `${sm}/sensormine-door-logo-mockup-1250x190.webp`, alt: "Mockup of the 1250 x 190 mm SensorMine logo across the ute doors", ...mock },
        { src: `${sm}/sensormine-tray-side-qr-code-mockup-700x290.webp`, alt: "Mockup of the 700 x 290 mm SensorMine tray-side graphic with website and QR code", ...mock },
      ],
    },
    specs: {
      title: "Graphics specifications",
      columns: ["Graphic", "Size (W x H)", "Placement", "Quantity"],
      rows: [
        ["SensorMine logo", "850 x 130 mm", "Front bonnet", "1"],
        ["SensorMine logo", "1250 x 190 mm", "Across the doors, both sides", "2"],
        ["SensorMine.io logo, website and QR code", "700 x 290 mm", "Rear side of the tray, both sides", "2"],
      ],
      note: "All graphics are printed in full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, so the colours and QR code stay sharp through sun, rain and washing.",
    },
    result: {
      title: "The result: a ute that turns interest into website visits",
      paragraphs: ["The finished ute carries the SensorMine brand cleanly on the front and both sides. The colourful logo icon stands out against the white paint, and the tray-side QR code gives anyone who's curious a one-scan route to SensorMine.io."],
      after: [
        { src: `${sm}/sensormine-ute-tray-qr-code-decal.webp`, alt: "SensorMine.io website and QR code decal on the side of the ute tray", width: 1600, height: 1200 },
        { src: `${sm}/sensormine-io-website-qr-code-vehicle-graphic.webp`, alt: "Close-up of SensorMine.io logo and scannable QR code vehicle graphic", width: 1600, height: 1200 },
      ],
    },
    // Draft: waiting for Jeff's approval (and his surname and title) before it appears on the site.
    quote: { text: "We wanted the ute to look as modern as our technology. The team planned exactly where each graphic should go, showed us mockups, and the finished result is clean and professional. The QR code on the tray is a great touch, because people can find our website straight from the vehicle.", name: "Jeff", role: "SensorMine", approved: false },
    why: {
      title: "4 tips for vehicle signage that generates leads",
      points: [
        { label: "Big logo on the doors.", text: "The doors are your largest flat panels and the most visible from a distance." },
        { label: "Don't forget the front.", text: "A bonnet logo is seen head-on and in every rear-view mirror." },
        { label: "Put the QR code where people stand.", text: "The tray side or tailgate is where people are close enough to scan." },
        { label: "Keep it clean.", text: "A few strong elements read better than a vehicle covered in text." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For SensorMine, the two teams worked together on the layout, mockups, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Should I put a QR code on my work vehicle?", answer: "Yes, if you want people to visit your website. A QR code lets anyone behind your parked ute open your site with their phone in seconds. Place it where people stand close, such as the tray side or tailgate, not on the doors where it is only seen from a distance." },
      { question: "How big should a QR code be on a vehicle?", answer: "Big enough to scan from a metre or two away, with clear white space around it and strong contrast. On SensorMine's ute, the QR code sits on a 700 x 290 mm tray-side graphic, next to the logo and website, at a height that is easy to scan." },
      { question: "What signage should go on a company ute?", answer: "A good layout has a large logo across the doors for distance, a bonnet logo for the front, and contact details or a website and QR code on the rear sides where people see the vehicle up close. SensorMine's ute uses all three." },
      { question: "What material is used for ute logos and QR codes?", answer: "SensorMine's graphics are printed in full colour (CMYK) on polymeric hi-tack vinyl with a polymeric over-laminate, which protects the logo and QR code from sun, weather and washing so the code stays scannable." },
      { question: "Do you do vehicle signage in Melbourne?", answer: "Yes. Signs N' Wraps designs and installs vehicle signage, fleet graphics and wraps from our Laverton North store, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Make your vehicle work as hard as you do", text: "Book a free vehicle signage consultation. We'll plan the layout, show you a mockup on your own vehicle and help you add a QR code that turns attention into enquiries." },
  },
  {
    slug: "burger-frenzi-illuminated-signage-mill-park",
    title: "Burger Frenzi: Bold Illuminated Signage, Backed by a 12-Month Written Warranty",
    seoTitle: "Burger Shop Illuminated Signage | Burger Frenzi Case Study",
    metaDescription: "3D illuminated shop sign, pylon panel and acrylic wall sign for Burger Frenzi at The Stables Shopping Centre, backed by a 12-month written warranty.",
    summary: "Burger Frenzi needed signage that matched its loud, fun brand at The Stables Shopping Centre in Mill Park. Signs N' Wraps and our signage partner Quick Signage designed, made and installed three signs: a 3800 x 1100 mm 3D illuminated sign above the shop, a new 1100 x 800 mm illuminated panel on the shopping centre pylon, and a 1000 x 1000 mm acrylic feature sign inside. Installation was completed on 31 July 2026, and the signage is covered by our 12-month written warranty.",
    client: "Burger Frenzi",
    industry: "Restaurant (burgers)",
    location: "The Stables Shopping Centre, Mill Park VIC 3082",
    service: "Site measure, mockups, manufacture and installation",
    signageTypes: "3D illuminated shop sign, illuminated pylon panel, 10 mm acrylic wall sign",
    snapshot: [
      ["Client", "Burger Frenzi"], ["Industry", "Restaurant (burgers)"], ["Location", "The Stables Shopping Centre, Mill Park VIC 3082"],
      ["Scope", "Shop sign, pylon panel, interior feature sign"], ["Installed", "31 July 2026"], ["Warranty", "12 months, to 31 July 2027"],
    ],
    highlights: [["3.8 m", "3D illuminated shop sign"], ["12-month", "written warranty"], ["Mill Park", "burger restaurant"]],
    published: "2026-12-08",
    startDate: "2026-07-01", completedDate: "2026-07-31",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts"],
    services: ["3D illuminated shop sign (3800 x 1100 mm, 50 mm deep)", "Illuminated pylon sign panel (1100 x 800 mm)", "10 mm acrylic cut wall sign (1000 x 1000 mm)", "Design, manufacture and installation"],
    featured: { src: `${bf}/burger-frenzi-3d-illuminated-red-letter-shop-sign.webp`, alt: "Burger Frenzi 3D illuminated red letter sign above the shop at The Stables Shopping Centre", width: 1600, height: 1200 },
    heroPosition: "center 45%",
    promise: {
      badge: "12-month written warranty",
      title: "12-month written warranty",
      intro: "Every Burger Frenzi sign is covered under our Product Warranty Policy. The warranty started on the day the job was installed: installation was completed on 31 July 2026, so cover runs for 12 months, to 31 July 2027.",
      points: [
        { label: "Materials and workmanship:", text: "defects are covered." },
        { label: "Electrical components:", text: "faulty LED modules, drivers and wiring are covered." },
        { label: "Finishes:", text: "premature deterioration under normal conditions is covered." },
        { label: "Local support.", text: "Because we manufacture locally, if anything needs attention during the warranty, our team can inspect and fix it quickly." },
      ],
    },
    challenge: {
      title: "The challenge: stand out in a busy shopping centre",
      paragraphs: [
        "The Stables Shopping Centre is home to big names like Woolworths, so a new burger shop needed signage that could compete. Burger Frenzi's slot on the main pylon sign was a damaged, peeling panel left by a previous tenant, and the shop itself needed a sign that would grab attention day and night.",
        "The brand, with its bold red script and \"Crave the Chaos!\" slogan, called for signage with energy. Burger Frenzi needed:",
      ],
      needs: ["a bright sign above the shop, visible across the car park at night", "a new pylon panel, so drivers on the road could find them", "a feature sign inside to set the vibe and create a photo spot"],
      before: [
        { src: `${bf}/the-stables-shopping-centre-pylon-sign-before.webp`, alt: "The Stables Shopping Centre pylon sign before the Burger Frenzi panel", width: 661, height: 493 },
        { src: `${bf}/damaged-pylon-sign-panel-before-replacement.webp`, alt: "Damaged, peeling pylon sign panel before replacement", width: 225, height: 502 },
        { src: `${bf}/pylon-sign-panel-measure-1-19m.webp`, alt: "Measuring the pylon sign panel slot at 1.19 m wide", width: 235, height: 504 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We measured the pylon slot and the shopfront, then prepared a mockup of every sign so Burger Frenzi could approve each one before production. All three use the brand's red script logo on black for maximum contrast.",
      images: [
        { src: `${bf}/burger-frenzi-3d-illuminated-shop-sign-mockup-3800x1100.webp`, alt: "Mockup of the 3800 x 1100 mm Burger Frenzi 3D illuminated shop sign", ...mock },
        { src: `${bf}/burger-frenzi-acrylic-wall-sign-mockup-1000x1000.webp`, alt: "Mockup of the 1000 x 1000 mm Burger Frenzi acrylic wall sign with Crave the Chaos slogan", ...mock },
        { src: `${bf}/burger-frenzi-illuminated-pylon-panel-mockup-1100x800.webp`, alt: "Mockup of the 1100 x 800 mm Burger Frenzi illuminated pylon panel", ...mock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction", "Lighting"],
      rows: [
        ["Sign above the shop", "3800 x 1100 mm", "3D lettering, 50 mm deep, deep red", "Illuminated"],
        ["Pylon sign panel", "1100 x 800 mm", "Replacement panel for the shopping centre pylon", "Illuminated"],
        ["Inside wall sign", "1000 x 1000 mm", "10 mm acrylic cut sign", "Non-lit, lit by feature wall lights"],
      ],
    },
    build: {
      title: "Made locally, step by step",
      intro: "Every Burger Frenzi sign was made in the workshop: the 3D letters cut, assembled, wired and tested, the pylon panel built, and the wall sign assembled and detailed, then each one checked and wrapped before installation.",
      groups: [
        { title: "3D illuminated letters", text: "Cutting and assembling the 50 mm deep letters, fitting and wiring the LEDs, and testing every connection before the sign leaves the workshop.", videos: [
          bfClip("burger-frenzi-3d-letter-production", "3D letters in production", "Burger Frenzi 3D letters being made in the workshop.", 13.8),
          bfClip("burger-frenzi-3d-letter-assembly", "Assembling the 3D letters", "Assembling the Burger Frenzi 3D letters.", 15),
          bfClip("burger-frenzi-led-wiring-assembly", "Fitting and wiring the LEDs", "LED modules being fitted and wired inside the Burger Frenzi letters.", 17.9),
          bfClip("burger-frenzi-electrical-quality-check", "Testing every electrical connection", "Quality check of the electrical connections in the illuminated letters.", 7.4),
          bfClip("burger-frenzi-3d-illuminated-sign-test", "The illuminated sign lit up", "The Burger Frenzi illuminated sign switched on in the workshop.", 15),
          bfClip("burger-frenzi-3d-letters-workshop", "Finished 3D letters", "The finished Burger Frenzi 3D letters in the workshop.", 11.8),
        ] },
        { title: "Illuminated pylon panel", videos: [
          bfClip("burger-frenzi-pylon-lightbox-panel", "The illuminated pylon panel", "The new illuminated Burger Frenzi panel for The Stables Shopping Centre pylon.", 12.6),
        ] },
        { title: "Inside wall sign", text: "The \"Crave the Chaos!\" feature sign: red lettering assembled on the black panel, then detailed and finished.", videos: [
          bfClip("burger-frenzi-wall-sign-red-vinyl-assembly", "Red lettering assembled", "Assembling the red Burger Frenzi lettering for the wall sign.", 17.1),
          bfClip("burger-frenzi-non-illuminated-wall-sign", "The wall sign taking shape", "The Burger Frenzi wall sign taking shape in the workshop.", 13.6),
          bfClip("burger-frenzi-wall-sign-detailing", "Detailing the slogan", "Detailing the Crave the Chaos slogan on the wall sign.", 5.3),
          bfClip("burger-frenzi-wall-sign-finished", "The finished wall sign", "The finished Burger Frenzi Crave the Chaos wall sign.", 9.6),
        ] },
        { title: "Ready for installation", videos: [
          bfClip("burger-frenzi-final-check-before-installation", "Final check before installation", "A final check of the Burger Frenzi signage before installation.", 15),
          bfClip("burger-frenzi-packing-for-installation", "Wrapped up and ready to install", "The Burger Frenzi signage wrapped and ready for installation.", 12.9),
        ] },
      ],
    },
    result: {
      title: "The result: a burger shop you can spot from the road",
      paragraphs: ["Burger Frenzi now owns its corner of The Stables. The red 3D letters glow above the shop, the new pylon panel sits alongside Woolworths for every passing driver to see, and inside, the \"Crave the Chaos!\" acrylic sign is framed by wall lights and greenery, ready for customer photos."],
      after: [
        { src: `${bf}/burger-frenzi-pylon-sign-the-stables-shopping-centre.webp`, alt: "Burger Frenzi illuminated panel on The Stables Shopping Centre pylon sign", width: 1600, height: 1200 },
        { src: `${bf}/burger-frenzi-acrylic-wall-sign-crave-the-chaos.webp`, alt: "Burger Frenzi acrylic wall sign with Crave the Chaos slogan between wall lights", width: 1600, height: 1200 },
        { src: `${bf}/burger-frenzi-restaurant-interior-feature-sign.webp`, alt: "Burger Frenzi interior feature sign with greenery and wall lights", width: 1600, height: 1200 },
      ],
    },
    why: {
      title: "Why a written warranty matters for illuminated signs",
      points: [
        { label: "Electrical parts are covered.", text: "LED modules, drivers and wiring are the parts most likely to need attention, and they're included." },
        { label: "Clear dates.", text: "The warranty starts on the installation date, so you know exactly when cover ends." },
        { label: "Finishes are protected.", text: "Premature deterioration under normal conditions is covered." },
        { label: "Local support.", text: "We make signs locally, so warranty fixes don't depend on overseas parts." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Burger Frenzi, the two teams worked together on the measure, mockups, manufacture and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Does illuminated signage come with a warranty?", answer: "Yes. Burger Frenzi's signage is covered by a 12-month written warranty that started on the installation date, 31 July 2026, and runs to 31 July 2027. It covers defects in materials or workmanship, faulty electrical components such as LED modules, drivers and wiring, and premature deterioration of finishes under normal conditions." },
      { question: "When does a signage warranty start?", answer: "Our warranty period starts on the date of installation, not the date of order or manufacture. For Burger Frenzi, installation was completed on 31 July 2026, so the 12-month warranty runs through to 31 July 2027." },
      { question: "Can you replace a panel on a shopping centre pylon sign?", answer: "Yes. We measure the existing pylon slot, then make a new illuminated panel to fit. For Burger Frenzi at The Stables Shopping Centre, we replaced a damaged, peeling panel with a new 1100 x 800 mm illuminated Burger Frenzi panel." },
      { question: "What signage does a burger shop or takeaway need?", answer: "Most takeaways need a bright illuminated sign above the shop, a panel on the shopping centre pylon so drivers can find them, and a feature sign inside for atmosphere and customer photos. Burger Frenzi has all three." },
      { question: "What is a 3D illuminated letter sign?", answer: "A 3D illuminated sign is made of raised letters with LED lighting inside, so the letters glow at night. Burger Frenzi's shop sign is 3800 x 1100 mm with 50 mm deep red illuminated lettering." },
    ],
    reels: [],
    cta: { title: "Opening a restaurant or takeaway?", text: "Book a free signage consultation. We'll measure your site, show you mockups and back your signage with a written warranty." },
  },
  {
    slug: "james-an-college-geelong-shopfront-signage",
    title: "James An College: Shopfront and Window Signage on Moorabool Street, Geelong",
    seoTitle: "Shopfront & Window Signage Geelong | James An College",
    metaDescription: "ACP awning signs and transparent window vinyl for James An College on Moorabool St, Geelong. Glass graphics fitted from inside, as the client requested.",
    summary: "James An College, VCE, scholarship and selective school specialists since 1986, moved into Tredow House at 230-232 Moorabool St, Geelong. Signs N' Wraps and our signage partner Quick Signage replaced the old awning signs with a 4595 x 640 mm front sign and a 1990 x 640 mm side sign in ACP, then added transparent window vinyl and door graphics. At the client's request, every glass graphic was installed from the inside.",
    client: "James An College",
    industry: "Education (tutoring and exam coaching)",
    location: "230-232 Moorabool St, Geelong VIC 3220",
    service: "Design, mockups, print and installation",
    signageTypes: "Front and side awning signs, window vinyl, door graphics",
    snapshot: [
      ["Client", "James An College"], ["Industry", "Education (tutoring and exam coaching)"], ["Location", "230-232 Moorabool St, Geelong VIC 3220"],
      ["Scope", "Front and side awning signs, window vinyl, door graphics"], ["Materials", "ACP with full-colour print and laminate; transparent vinyl"],
      ["Installation note", "All glass graphics fitted from inside"],
    ],
    highlights: [["2 awning signs", "front and side, in ACP"], ["Inside the glass", "all window and door vinyl"], ["Geelong", "Moorabool Street"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts", "printing"],
    services: ["Front awning sign, ACP (4595 x 640 mm)", "Side awning sign, ACP (1990 x 640 mm)", "Transparent window vinyl (2970 W x 2600 H mm)", "Window and door graphics", "Design, print and installation"],
    featured: { src: `${jac}/james-an-college-geelong-awning-sign-front-and-side.webp`, alt: "James An College ACP awning signs on the front and side of the Moorabool Street shopfront in Geelong", ...jacPhoto },
    heroPosition: "center 60%",
    challenge: {
      title: "The challenge: a new tenancy carrying the last tenant's signs",
      paragraphs: [
        "When James An College leased the ground-floor tenancy at Tredow House, the awning still carried the previous tenant's branding. The college needed parents and students walking along Moorabool Street to know straight away that a tutoring centre had moved in.",
        "The new signage had to:",
      ],
      needs: ["replace the old awning signs on the front and side", "show what the college teaches: VCE, scholarships and selective school preparation", "use the windows to list subjects and programs", "keep all glass graphics on the inside of the windows"],
      before: [
        { src: `${jac}/moorabool-street-geelong-shopfront-before-james-an-college.webp`, alt: "Moorabool Street shopfront in Geelong before James An College signage", width: 1200, height: 1600 },
        { src: `${jac}/tredow-house-230-moorabool-st-before-signage.webp`, alt: "Tredow House at 230 Moorabool St, Geelong, before the new signage", width: 404, height: 496 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We prepared mockups of every sign on photos of the building. The design uses the college's navy blue \"JAC\" triangle logo and serif lettering on white, with the \"Australia's No.1\" line and the college's phone number and email on the awning.",
      text: ["After approving the mockups, the client asked us to add two more pieces: a graphic for the entry door and a transparent vinyl graphic running across the first-floor windows. We measured and quoted the extra work and matched it to the original designs."],
      images: [
        { src: `${jac}/james-an-college-front-acp-sign-mockup-4595x640.webp`, alt: "Mockup of the 4595 x 640 mm James An College front awning sign", ...jacMock },
        { src: `${jac}/james-an-college-side-acp-sign-mockup-1990x640.webp`, alt: "Mockup of the 1990 x 640 mm James An College side awning sign", ...jacMock },
        { src: `${jac}/james-an-college-door-transparent-vinyl-logo-mockup.webp`, alt: "Mockup of the James An College JAC logo in transparent vinyl on the entry door", ...jacMock },
        { src: `${jac}/james-an-college-window-vinyl-print-mockup.webp`, alt: "Mockup of the James An College window vinyl listing primary and secondary subjects", ...jacMock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction"],
      rows: [
        ["Front awning sign", "4595 x 640 mm", "ACP, full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate"],
        ["Side awning sign", "1990 x 640 mm", "ACP, full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate"],
        ["Transparent window vinyl", "2970 x 2600 mm", "Transparent vinyl, applied from inside the glass"],
      ],
    },
    result: {
      title: "The result: a tutoring centre you can't walk past",
      paragraphs: ["The James An College brand now runs along the front and side of the awning, readable from both directions on Moorabool Street. The shopfront window lists the programs on offer (English, Maths, General Ability, Science, selective schools and scholarships), the JAC logo marks the entry door, and the first-floor windows carry the college name above the street."],
      after: [
        { src: `${jac}/james-an-college-geelong-shopfront-signage-complete.webp`, alt: "James An College shopfront on Moorabool Street, Geelong, with ACP awning sign and first-floor window vinyl", ...jacPhoto },
        { src: `${jac}/james-an-college-acp-awning-sign-moorabool-street.webp`, alt: "Close-up of the James An College front awning sign", ...jacPhoto },
        { src: `${jac}/james-an-college-window-vinyl-and-door-logo.webp`, alt: "James An College window vinyl listing subjects, and JAC logo on the entry door", ...jacPhoto },
        { src: `${jac}/james-an-college-first-floor-transparent-window-vinyl.webp`, alt: "Transparent James An College window vinyl across the first-floor windows", ...jacPhoto },
      ],
    },
    why: {
      title: "Why this signage works for a tutoring centre",
      points: [
        { label: "Seen from both directions.", text: "Front and side awning signs reach people walking either way along the street." },
        { label: "Programs on the glass.", text: "Window graphics answer parents' first question: what do you teach?" },
        { label: "Branding up high.", text: "First-floor window vinyl makes the centre visible from across the road and from passing cars." },
        { label: "Protected glass graphics.", text: "Applying vinyl from inside keeps it safe from weather, cleaning and tampering." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage, a Geelong-based signage company. For James An College, the two teams worked together on the mockups, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Can you replace the old signs on an existing shop awning?", answer: "Yes. When James An College moved into 230-232 Moorabool St, Geelong, we replaced the previous tenant's awning signs with a new 4595 x 640 mm front sign and a 1990 x 640 mm side sign, both made from ACP with full-colour printed vinyl and laminate." },
      { question: "Can window graphics be installed from the inside of the glass?", answer: "Yes. James An College asked for all window and door graphics to be applied from the inside, and that is how we installed them. Inside application protects the vinyl from weather, cleaning and tampering." },
      { question: "What is transparent window vinyl?", answer: "Transparent window vinyl is a see-through film printed with your branding. It puts your logo and message on the glass while still letting light in and letting people inside see out. It suits upper-floor windows and shopfronts." },
      { question: "Can I add more signs after the mockups are approved?", answer: "Yes. After approving the first mockups, James An College added graphics for the entry door and the first-floor windows. We measured, quoted and designed the extra pieces so everything matched." },
      { question: "Do you make signage in Geelong?", answer: "Yes. Signs N' Wraps designs, prints and installs shopfront, awning and window signage in Geelong with our Geelong-based signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Moving into a new shop?", text: "Book a free signage consultation. We'll replace the old tenant's signs, show you mockups on photos of your shopfront and make the most of your windows." },
  },
  {
    slug: "ortec-finance-melbourne-office-signage",
    title: "Ortec Finance: Global Brand Standards, Delivered Locally in Melbourne",
    seoTitle: "Corporate Office Signage Melbourne | Ortec Finance Case Study",
    metaDescription: "A reception lightbox and glass door logo for Ortec Finance's Melbourne office, matched to the global brand design from its Rotterdam headquarters.",
    summary: "Ortec Finance, a global investment and risk management technology company headquartered in Rotterdam, needed signage for its Melbourne office that matched its offices around the world. Working from a door design supplied by the company, Signs N' Wraps and our signage partner Quick Signage delivered a 1340 x 600 mm reception lightbox for the feature wall and a 750 x 313 mm vinyl logo for the glass door.",
    client: "Ortec Finance",
    industry: "Financial technology (investment and risk management)",
    location: "Melbourne office",
    service: "Design adaptation, mockups, print and installation",
    signageTypes: "Reception lightbox, glass door logo",
    snapshot: [
      ["Client", "Ortec Finance (ortecfinance.com)"], ["Industry", "Financial technology (investment and risk management)"], ["Location", "Melbourne office"],
      ["Scope", "Reception lightbox, glass door logo"], ["Brief", "Match the company's global office door design"], ["Service", "Design adaptation, mockups, print and installation"],
    ],
    highlights: [["Global brand", "matched to Rotterdam HQ design"], ["1340 x 600 mm", "reception lightbox"], ["Glass door", "vinyl cut logo"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage"],
    services: ["Reception lightbox (1340 x 600 mm)", "Glass door logo, vinyl cut (750 x 313 mm)", "Design adaptation to global brand standards", "Print and installation"],
    featured: { src: `${ort}/ortec-finance-illuminated-lightbox-sign-melbourne-office.webp`, alt: "Illuminated Ortec Finance lightbox sign on a dark timber feature wall in the Melbourne office", ...ortPhoto },
    challenge: {
      title: "The challenge: one global brand, many offices",
      paragraphs: [
        "Ortec Finance provides technology for risk and return management to pension funds, asset managers and insurers. Alongside its Rotterdam headquarters, it has offices in Amsterdam, London, Toronto, Zürich, Melbourne, Singapore and New York.",
        "For a company like this, every office should feel like part of one brand. Ortec sent us the glass door design used in its other offices, featuring the Ortec Finance logo and flowing wave lines. Our job was to bring that same look to the Melbourne office, which had:",
      ],
      needs: ["clear glass entry doors with no branding", "a dark, angled timber feature wall in reception with no sign"],
      before: [
        { src: `${ort}/ortec-finance-melbourne-office-glass-doors-before-signage.webp`, alt: "Ortec Finance Melbourne office glass doors before signage", width: 1353, height: 1162 },
        { src: `${ort}/ortec-finance-office-glass-door-before-logo.webp`, alt: "Ortec Finance office glass door before the logo was applied", width: 675, height: 1800 },
        { src: `${ort}/ortec-finance-global-glass-door-design-reference.webp`, alt: "Ortec Finance's global glass door design used as the brief", width: 242, height: 646 },
        { src: `${ort}/ortec-finance-glass-door-wave-graphic-concept.webp`, alt: "Concept of the Ortec Finance logo and wave graphic on the double glass doors", width: 736, height: 633 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We adapted the global design to the Melbourne office and prepared a mockup of each sign on photos of the real space, so the team could approve them before production:",
      steps: [
        { label: "Glass door logo (750 x 313 mm)", text: "the Ortec Finance logo cut from vinyl for the glass door." },
        { label: "Reception lightbox (1340 x 600 mm)", text: "the logo and the brand's wave lines in full colour on a black face, sized for the timber feature wall." },
      ],
      images: [
        { src: `${ort}/ortec-finance-glass-door-logo-mockup-750x313.webp`, alt: "Mockup of the 750 x 313 mm Ortec Finance vinyl logo on the glass door", ...ortMock },
        { src: `${ort}/ortec-finance-office-lightbox-mockup-1340x600.webp`, alt: "Mockup of the 1340 x 600 mm Ortec Finance lightbox on the reception feature wall", ...ortMock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction"],
      rows: [
        ["Glass door logo", "750 x 313 mm", "Vinyl cut logo"],
        ["Reception lightbox", "1340 x 600 mm", "Lightbox, full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate"],
      ],
    },
    result: {
      title: "The result: a Melbourne office that looks like Ortec everywhere else",
      paragraphs: ["The reception lightbox now glows against the dark timber feature wall, carrying the Ortec Finance logo in its green, orange and red brand colours with the signature wave lines below. Visitors see the same brand they would in Rotterdam, London or New York."],
      after: [
        { src: `${ort}/ortec-finance-reception-lightbox-sign.webp`, alt: "Ortec Finance reception lightbox sign on the timber feature wall", ...ortPhoto },
        { src: `${ort}/ortec-finance-lightbox-wave-graphic-close-up.webp`, alt: "Close-up of the Ortec Finance lightbox with the brand's wave graphic", ...ortPhoto },
        { src: `${ort}/ortec-finance-corporate-office-sign-feature-wall.webp`, alt: "Ortec Finance corporate office sign on the angled timber feature wall", ...ortPhoto },
      ],
    },
    // Draft: waiting for Sarah's approval before it appears on the site.
    quote: { text: "We needed our Melbourne office to match the look of our offices overseas. We sent through our global design, and the team adapted it perfectly to our space, with mockups that made approval easy. The lightbox looks fantastic on our feature wall, and visitors notice it straight away. Professional, responsive and great to work with.", name: "Sarah House", role: "Office Manager, Ortec Finance", approved: false },
    why: {
      title: "Why brand-consistent office signage matters",
      points: [
        { label: "One brand, everywhere.", text: "Clients and staff moving between offices see the same identity." },
        { label: "A strong first impression.", text: "A lit reception sign tells visitors they've arrived at an established company." },
        { label: "Design adapted, not reinvented.", text: "Working from a global design keeps the brand right while fitting the local space." },
        { label: "Local delivery.", text: "A Melbourne team handles measuring, mockups, production and installation, with no need to ship signs from overseas." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Ortec Finance, the two teams worked together on the mockups, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Can you match signage to our global brand guidelines?", answer: "Yes. Ortec Finance supplied a door design used in its offices overseas, and we adapted it to the Melbourne office's doors and feature wall, keeping the logo, colours and wave graphic consistent with the global brand." },
      { question: "What signage does a corporate office reception need?", answer: "Most corporate offices need a reception or feature-wall sign that visitors see as they arrive, and branding on the glass entry doors. Ortec Finance's Melbourne office has a 1340 x 600 mm lightbox on the feature wall and a vinyl logo on the glass door." },
      { question: "What is a lightbox sign?", answer: "A lightbox is a slim box with LED lighting inside and a printed face, so the graphic glows evenly. It suits reception areas because it stands out against dark walls and draws the eye without being harsh." },
      { question: "How do you put a logo on a glass office door?", answer: "We cut the logo from vinyl to the exact size, here 750 x 313 mm, and apply it to the glass. Vinyl logos are crisp, durable and can be removed cleanly if the office layout changes." },
      { question: "Do you install office signage in Melbourne?", answer: "Yes. Signs N' Wraps designs, prints and installs office, reception and glass signage across Melbourne from our Laverton North store, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Setting up a new office?", text: "Book a free signage consultation. Send us your brand guidelines and we'll show you mockups on photos of your own space before anything is made." },
  },
  {
    slug: "myt-framing-ravenhall-building-and-ute-signage",
    title: "MYT Framing Solutions: Matching Building and Ute Signage in Ravenhall",
    seoTitle: "Building & Ute Signage Ravenhall | MYT Framing Case Study",
    metaDescription: "A 3D raised PVC logo on a Ravenhall warehouse and matching Toyota HiLux ute signage for MYT Framing Solutions: one brand, building and vehicle.",
    summary: "MYT Framing Solutions, a light gauge steel framing company, needed branding for its building at 70 Katherine Drive, Ravenhall, and its work ute. Signs N' Wraps and our signage partner Quick Signage recreated the company's logo as print-ready artwork, then delivered a raised 20 mm PVC logo for the building, logos on both doors of their Toyota HiLux tray ute, and tray-back signage with the phone number and website. Building and ute now carry the same brand.",
    client: "MYT Framing Solutions",
    industry: "Construction (light gauge steel framing)",
    location: "70 Katherine Drive, Ravenhall VIC 3023",
    service: "Site visit, artwork, mockups, print and installation",
    signageTypes: "Building logo, ute door logos, ute tray back",
    snapshot: [
      ["Client", "MYT Framing Solutions (mytframing.com.au)"], ["Industry", "Construction (light gauge steel framing)"], ["Location", "70 Katherine Drive, Ravenhall VIC 3023"],
      ["Scope", "Building logo, ute door logos, ute tray back"], ["Site visit", "16 September 2026"], ["Service", "Site visit, artwork, mockups, print and installation"],
    ],
    highlights: [["20 mm raised", "3D PVC building logo"], ["Building + ute", "one matching brand"], ["Ravenhall", "Melbourne's west"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    startDate: "2026-09-16",
    category: "Commercial signage",
    tags: ["signs", "signage", "fleet"],
    services: ["Raised 20 mm PVC logo on building wall (2550 x 2550 mm area)", "Ute door logos, both sides (1200 x 740 mm door area)", "Ute tray back signage with phone and website", "Logo artwork recreated from the client's logo", "Design, print and installation"],
    featured: { src: `${myt}/myt-framing-solutions-ravenhall-warehouse-signage.webp`, alt: "MYT Framing Solutions warehouse in Ravenhall with a raised 3D logo sign on the corner", width: 1800, height: 1350 },
    heroPosition: "85% center",
    challenge: {
      title: "The challenge: a new building and a plain ute",
      paragraphs: [
        "MYT Framing Solutions specialises in light gauge steel (LGS) framing for residential and commercial construction, designing, manufacturing and installing wall frames, roof trusses and floor joists. With offices in Adelaide and Ravenhall, it serves South Australia and Victoria.",
        "Its Ravenhall building was a striking modern warehouse with timber-look battens and grey cladding, but no branding. The company's Toyota HiLux tray ute was plain white. MYT needed:",
      ],
      needs: ["a bold logo on the building, visible from Katherine Drive", "matching signage on the ute, so the business looks the same on site and on the road", "print-ready artwork recreated from their existing logo"],
      before: [
        { src: `${myt}/myt-framing-ravenhall-building-before-signage.webp`, alt: "MYT Framing Solutions building in Ravenhall before signage", width: 1306, height: 1019 },
        { src: `${myt}/myt-framing-blank-feature-wall-before-3d-logo.webp`, alt: "Blank white feature wall on the MYT Framing building before the 3D logo", width: 1305, height: 1774 },
        { src: `${myt}/toyota-hilux-tray-ute-door-before-signage.webp`, alt: "Plain Toyota HiLux tray ute door before MYT Framing signage", width: 1320, height: 1087 },
      ],
    },
    mockups: {
      title: "Site visit, artwork and mockups",
      intro: "We visited the site on 16 September 2026 to measure the building wall and the ute. Our designers then recreated the MYT Framing Solutions logo as clean, print-ready artwork, keeping the blue and orange steel-frame icon and the \"Building Future In LGS\" tagline.",
      text: ["We prepared mockups showing every sign on photos of the real building and vehicle, so the client could approve each one before production."],
      images: [
        { src: `${myt}/myt-framing-raised-pvc-wall-logo-mockup.webp`, alt: "Mockup of the MYT Framing Solutions raised PVC logo on the building wall", ...mytMock },
        { src: `${myt}/myt-framing-ute-door-logo-mockup.webp`, alt: "Mockup of the MYT Framing Solutions logo on the Toyota HiLux doors", ...mytMock },
        { src: `${myt}/myt-framing-ute-tray-back-signage-mockup.webp`, alt: "Mockup of the MYT Framing tray back signage with phone number and website", ...mytMock },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size", "Construction", "Quantity"],
      rows: [
        ["Building logo", "Within a 2550 x 2550 mm wall area", "20 mm raised PVC, full-colour print on polymeric hi-tack vinyl with polymeric over-laminate", "1"],
        ["Ute door logo", "1200 x 740 mm door area", "Full-colour print on polymeric hi-tack vinyl with polymeric over-laminate", "2 (left and right)"],
        ["Ute tray back", "Logo, TOYOTA badge, phone and website", "Vinyl", "1"],
      ],
    },
    result: {
      title: "The result: one brand on the building and the road",
      paragraphs: ["The raised MYT Framing Solutions logo now stands out on the building, with the blue and orange colours popping against the cladding. The Toyota HiLux carries the same logo on both doors, and the tray back gives drivers behind it the phone number (0433 366 435) and website (mytframing.com.au). Parked outside the building, the ute and the sign read as one business."],
      after: [
        { src: `${myt}/myt-framing-raised-3d-pvc-logo-sign-ravenhall.webp`, alt: "Raised 3D PVC MYT Framing Solutions logo on the Ravenhall building", width: 1269, height: 1240 },
        { src: `${myt}/myt-framing-solutions-building-logo-dark-cladding.webp`, alt: "MYT Framing Solutions logo on the dark grey cladding of the building", width: 1350, height: 1800 },
        { src: `${myt}/myt-framing-building-sign-and-branded-ute.webp`, alt: "MYT Framing building sign with the branded ute parked out front", width: 1350, height: 1800 },
        { src: `${myt}/myt-framing-toyota-hilux-ute-door-signage.webp`, alt: "MYT Framing Solutions logo on the door of a Toyota HiLux tray ute", width: 1528, height: 1029 },
        { src: `${myt}/myt-framing-ute-tray-back-vinyl-phone-website.webp`, alt: "MYT Framing tray back signage with phone number and website", width: 1712, height: 396 },
      ],
    },
    // Draft: waiting for Jigar's approval before it appears on the site.
    quote: { text: "We wanted our new building and our ute to look like one professional business. The team came out to measure, recreated our logo properly and showed us mockups of everything before it was made. The 3D logo on the building looks great, and the ute matches it perfectly. Easy to deal with from start to finish.", name: "Jigar Patel", role: "Managing Director, MYT Framing Solutions", approved: false },
    why: {
      title: "Why building and vehicle signage should match",
      points: [
        { label: "Instant recognition.", text: "Customers who see your ute on site recognise your building, and the other way around." },
        { label: "A professional image.", text: "Consistent branding tells clients you're an established company." },
        { label: "One set of artwork.", text: "Clean, print-ready artwork works at every size, from a building wall to a tray back." },
        { label: "One supplier.", text: "A single team for building and vehicle signage means less coordination and a better match." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For MYT Framing Solutions, the two teams worked together on the site visit, artwork, mockups, production and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Can you do our building sign and our ute signage together?", answer: "Yes. For MYT Framing Solutions in Ravenhall we made the raised 3D logo for the building and the signage for their Toyota HiLux ute from the same artwork, so the business looks the same on the building and on the road." },
      { question: "What is a raised PVC logo sign?", answer: "A raised PVC logo is cut from solid PVC sheet, printed in full colour and fixed to the wall so it stands out from the surface. MYT Framing's building logo is 20 mm raised PVC, printed with UV-protected vinyl and laminate." },
      { question: "Can you recreate our logo if we don't have print-ready artwork?", answer: "Yes. For MYT Framing Solutions we recreated the artwork from the client's existing logo so it would print and cut cleanly at large sizes, from a building-sized wall logo down to the back of a ute tray." },
      { question: "What should go on the back of a tray ute?", answer: "Keep it simple and readable for drivers behind you: your logo, phone number and website. MYT Framing's tray back carries the logo, phone number and website alongside the TOYOTA badge." },
      { question: "Do you install building signage in Ravenhall?", answer: "Yes. Ravenhall is close to our Laverton North store, and we design, make and install building and vehicle signage across Melbourne's west, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Need your building and vehicles branded?", text: "Book a free signage consultation. We'll visit your site, measure your building and vehicles, and show you mockups before anything is made." },
  },
  {
    slug: "the-beauty-palette-geelong-west-salon-signage",
    title: "The Beauty Palette: An Elegant Awning Sign for a Geelong West Beauty Salon",
    seoTitle: "Beauty Salon Signage Geelong West | The Beauty Palette",
    metaDescription: "A 6.5 m black ACP awning sign with vinyl cut lettering and a 600 mm round PVC logo for The Beauty Palette on Pakington Street, Geelong West.",
    summary: "The Beauty Palette by Priyanka is a beauty salon at 9/252-254 Pakington Street, Geelong West. Signs N' Wraps and our signage partner Quick Signage made and installed a 6500 x 400 mm black ACP awning sign with vinyl cut lettering listing the salon's services, plus a 600 mm round logo on 16 mm white PVC.",
    client: "The Beauty Palette by Priyanka",
    industry: "Beauty salon",
    location: "9/252-254 Pakington Street, Geelong West VIC 3218",
    service: "Design, production and installation",
    signageTypes: "Awning sign, round logo",
    snapshot: [
      ["Client", "The Beauty Palette by Priyanka"], ["Industry", "Beauty salon"], ["Location", "9/252-254 Pakington Street, Geelong West VIC 3218"],
      ["Scope", "Awning sign, round logo"], ["Services on the sign", "Lashes, Threading, Make-up, Waxing, Facial"],
    ],
    highlights: [["6.5 m", "black ACP awning sign"], ["600 mm", "round PVC logo"], ["Geelong West", "Pakington Street"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "shopfronts"],
    services: ["Black ACP awning sign with vinyl cut overlay (6500 x 400 mm)", "Round logo, 600 mm on 16 mm white PVC", "Design, production and installation"],
    featured: { src: `${tbp}/the-beauty-palette-geelong-west-shopfront-sign.webp`, alt: "The Beauty Palette salon in Geelong West with a black ACP awning sign and round logo", ...tbpWide },
    heroPosition: "20% 0%",
    challenge: {
      title: "The challenge: a hidden shopfront on Pakington Street",
      paragraphs: [
        "The salon sits behind a timber pergola and a large street tree on Pakington Street. The long beam across the front of the pergola had no signage, so people walking or driving past had no idea a beauty salon was there.",
        "The Beauty Palette needed a sign that would:",
      ],
      needs: ["run the full length of the pergola beam", "show the brand's elegant, feminine logo", "list every main service at a glance", "give passers-by a phone number to call or book"],
      before: [{ src: `${tbp}/the-beauty-palette-pakington-street-before-signage.webp`, alt: "The Beauty Palette's Pakington Street shopfront before signage", width: 677, height: 380 }],
    },
    design: {
      title: "Design: elegant, simple and easy to read",
      intro: "The design uses a long black panel with soft, nude-toned lettering to match the salon's brand.",
      points: [
        { label: "Round logo", text: "at one end of the panel." },
        { label: "Phone number (0455 217 058)", text: "next to the logo, so people can call to book." },
        { label: "The full service list", text: "Lashes | Threading | Make-up | Waxing | Facial." },
      ],
    },
    production: {
      title: "Production: made in our workshop",
      intro: "The 6500 mm panel was made from black aluminium composite panel (ACP) and overlaid with vinyl cut lettering.",
      paragraphs: [
        "Our team laid each section of lettering by hand on the workshop table, lining up the text across the full length of the sign.",
        "The logo was produced as a 600 mm round sign on 16 mm white PVC, giving it depth so it stands out from the panel.",
      ],
      images: [
        { src: `${tbp}/beauty-salon-sign-acp-panel-vinyl-production.webp`, alt: "The Beauty Palette sign panel with logo and phone number in production", ...tbpWide },
        { src: `${tbp}/applying-vinyl-cut-lettering-to-black-acp-sign.webp`, alt: "Applying vinyl cut lettering to the black ACP sign by hand", ...tbpTall },
        { src: `${tbp}/the-beauty-palette-acp-sign-makeup-lettering.webp`, alt: "The Beauty Palette sign section showing the Make-up lettering", ...tbpWide },
        { src: `${tbp}/the-beauty-palette-600mm-round-pvc-logo.webp`, alt: "The Beauty Palette 600 mm round logo on 16 mm white PVC", ...tbpTall },
        { src: `${tbp}/the-beauty-palette-waxing-facial-sign-panel.webp`, alt: "The Beauty Palette Waxing and Facial sign section", ...tbpWide },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size (W x H)", "Construction"],
      rows: [
        ["Awning sign", "6500 x 400 mm", "Black aluminium composite panel with vinyl cut overlay"],
        ["Round logo", "600 mm diameter", "16 mm white PVC"],
      ],
    },
    result: {
      title: "The result: a salon you can't miss",
      paragraphs: ["The Beauty Palette now has a sign that runs the full length of the pergola, with the round logo at the corner where it's seen from both directions on Pakington Street. Anyone walking past knows exactly what the salon offers and how to book."],
      after: [
        { src: `${tbp}/the-beauty-palette-geelong-west-shopfront-sign.webp`, alt: "The Beauty Palette awning sign with round logo on Pakington Street, Geelong West", ...tbpWide },
        { src: `${tbp}/beauty-salon-awning-sign-pakington-street-geelong-west.webp`, alt: "The Beauty Palette sign listing Lashes, Threading, Make-up, Waxing and Facial", ...tbpWide },
      ],
    },
    why: {
      title: "Why this signage works for a beauty salon",
      points: [
        { label: "Services at a glance.", text: "Listing every treatment tells passers-by exactly what's on offer." },
        { label: "A phone number to book.", text: "Customers can call straight from the street." },
        { label: "Elegant and on-brand.", text: "Black and nude tones match the salon's look and feel." },
        { label: "Logo with depth.", text: "The 16 mm PVC logo stands out from the panel and catches the eye." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage, a Geelong-based signage company. For The Beauty Palette, the two teams worked together on the design, production and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What signage suits a beauty salon?", answer: "A clean, elegant sign with the salon's logo, phone number and main services works best. The Beauty Palette's awning sign lists Lashes, Threading, Make-up, Waxing and Facial, so passers-by know exactly what's on offer." },
      { question: "What is an ACP awning sign?", answer: "An ACP awning sign is a long aluminium composite panel fixed along the front of an awning or verandah. The Beauty Palette's is 6500 x 400 mm in black ACP, with the lettering applied as vinyl cut overlay." },
      { question: "Can you make a round logo sign?", answer: "Yes. The Beauty Palette's logo is a 600 mm round sign on 16 mm white PVC, mounted at the end of the awning sign so the logo stands out from the panel." },
      { question: "Why list your services on your shop sign?", answer: "People walking or driving past decide in seconds whether you offer what they need. Listing your main services, plus a phone number, turns your sign into an advert that can bring in walk-ins and calls." },
      { question: "Do you make shop signs in Geelong West?", answer: "Yes. Signs N' Wraps makes and installs shop signs in Geelong West, along Pakington Street and across Geelong, with our Geelong-based signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Opening a salon or studio?", text: "Book a free signage consultation and see a mockup of your sign on a photo of your own shopfront before anything is made." },
  },
  {
    slug: "aspect-roof-plumbing-building-signage",
    title: "Aspect Roof Plumbing: Bold Building Signage for a Trade Business",
    seoTitle: "Warehouse Building Signage | Aspect Roof Plumbing Case Study",
    metaDescription: "A 4880 x 1220 mm ACP building sign and a 1000 mm CNC-cut round logo sign for Aspect Roof Plumbing's warehouse, printed in full colour.",
    summary: "Aspect Roof Plumbing needed its warehouse to show who's inside and how to reach them. Signs N' Wraps and our signage partner Quick Signage designed and made a 4880 x 1220 mm ACP building sign for the top of the glass facade and a 1000 mm round logo sign, CNC-cut from ACP to match the company's badge logo. Both are printed in full colour with a protective laminate.",
    client: "Aspect Roof Plumbing",
    industry: "Roof plumbing",
    location: "Victoria",
    service: "Mockups, CNC cutting, print and installation",
    signageTypes: "Main building sign, round logo sign",
    snapshot: [
      ["Client", "Aspect Roof Plumbing"], ["Industry", "Roof plumbing"], ["Scope", "Main building sign, round logo sign"],
      ["Materials", "ACP, full-colour print with polymeric over-laminate"], ["Service", "Mockups, CNC cutting, print and installation"],
    ],
    highlights: [["4880 x 1220 mm", "ACP building sign"], ["1000 mm", "CNC-cut round logo"], ["Trade business", "roof plumbing"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage"],
    services: ["ACP building sign (4880 x 1220 mm)", "Custom CNC-cut round ACP logo sign (1000 mm)", "Design, print and installation"],
    featured: { src: `${arp}/aspect-roof-plumbing-round-cnc-cut-acp-signs-handover.webp`, alt: "Brent Bowyer of Aspect Roof Plumbing holding his new 1000 mm round CNC-cut ACP logo sign", width: 1052, height: 1495 },
    heroPosition: "center 40%",
    challenge: {
      title: "The challenge: a smart building with no name",
      paragraphs: [
        "Aspect Roof Plumbing's warehouse has a sharp modern facade: grey cladding, a large glass wall and a tall, narrow feature window. But with no signage, nobody passing could tell which business was inside.",
        "The company needed:",
      ],
      needs: ["a large sign across the top of the glass facade, readable from the street", "its round badge logo on the side wall, with the phone number included", "strong navy, white and orange branding to match its uniforms and vehicles"],
      before: [
        { src: `${arp}/aspect-roof-plumbing-blank-wall-before-round-sign.webp`, alt: "Blank grey wall above the feature window before the round logo sign", width: 877, height: 1794 },
        { src: `${arp}/aspect-roof-plumbing-warehouse-facade-before-signage.webp`, alt: "Aspect Roof Plumbing's warehouse facade before signage", width: 1024, height: 1536 },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We prepared mockups showing both signs on photos of the actual building, so Brent could approve the size and position of each before production.",
      steps: [
        { label: "Main building sign (4880 x 1220 mm)", text: "\"ASPECT\" in white and \"ROOF PLUMBING\" in orange on a navy panel, in tall condensed lettering that reads clearly from a distance." },
        { label: "Round logo sign (1000 mm)", text: "the full Aspect badge, with the orange \"A\" icon in the centre and the phone number (0417 365 015) around the edge." },
      ],
      images: [
        { src: `${arp}/aspect-roof-plumbing-1000mm-round-acp-sign-mockup.webp`, alt: "Mockup of the 1000 mm round Aspect Roof Plumbing logo sign above the feature window", ...arpMock },
        { src: `${arp}/aspect-roof-plumbing-4880x1220-acp-building-sign-mockup.webp`, alt: "Mockup of the 4880 x 1220 mm Aspect Roof Plumbing ACP building sign", ...arpMock },
        { src: `${arp}/aspect-roof-plumbing-acp-sign-artwork.webp`, alt: "Aspect Roof Plumbing building sign artwork in navy, white and orange", width: 1500, height: 375 },
      ],
    },
    specs: {
      title: "Sign specifications",
      columns: ["Sign", "Size", "Construction", "Lighting"],
      rows: [
        ["Main building sign", "4880 x 1220 mm", "ACP, full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate", "Non-illuminated"],
        ["Round logo sign", "1000 mm diameter", "ACP, custom CNC-cut to a circle, full-colour (CMYK) print on polymeric hi-tack vinyl with polymeric over-laminate", "Non-illuminated"],
      ],
    },
    production: {
      title: "Production: CNC cut to shape",
      intro: "The round sign was CNC-cut from aluminium composite panel so its edge follows the badge logo exactly, with no square backing.",
      paragraphs: ["Both signs were printed in full colour and finished with a polymeric over-laminate to protect them from sun and weather."],
    },
    result: {
      title: "The result",
      paragraphs: ["Brent collected his finished round signs, ready to go up on the building. With the large navy sign across the top of the glass facade and the round badge beside the feature window, Aspect Roof Plumbing's warehouse now carries the same bold brand as its team and vehicles."],
      after: [
        { src: `${arp}/aspect-roof-plumbing-round-cnc-cut-acp-signs-handover.webp`, alt: "Brent Bowyer of Aspect Roof Plumbing collecting his finished 1000 mm round CNC-cut ACP logo signs", width: 1052, height: 1495 },
        { src: `${arp}/aspect-roof-plumbing-round-logo-sign-on-building.webp`, alt: "Aspect Roof Plumbing round logo sign on the building above the feature window", width: 207, height: 424 },
        { src: `${arp}/aspect-roof-plumbing-building-sign-warehouse.webp`, alt: "Aspect Roof Plumbing building sign across the top of the glass facade", width: 418, height: 628 },
      ],
    },
    // Draft: waiting for Brent's approval (and his title) before it appears on the site.
    quote: { text: "The team showed us exactly how both signs would look on the building before anything was made. The round sign came out perfect, with the logo and phone number crisp and bright, and the big sign across the front makes the place impossible to miss. Really happy with the result.", name: "Brent Bowyer", role: "Aspect Roof Plumbing", approved: false },
    why: {
      title: "Why this signage works for a trade business",
      points: [
        { label: "Seen from the street.", text: "A large sign across the facade makes the building easy to find." },
        { label: "The logo, not a box.", text: "A CNC-cut round sign shows the badge logo in its true shape." },
        { label: "Call straight away.", text: "The phone number on the badge turns passers-by into enquiries." },
        { label: "Consistent branding.", text: "Navy and orange tie the building to the team's uniforms and vehicles." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Aspect Roof Plumbing, the two teams worked together on the mockups, CNC cutting, printing and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "Can you make a round sign?", answer: "Yes. We CNC-cut aluminium composite panel to any shape. Aspect Roof Plumbing's logo sign is a 1000 mm circle, printed in full colour with UV-protective laminate, so the round badge logo keeps its true shape on the building." },
      { question: "What size should a warehouse sign be?", answer: "Big enough to read from the street and the car park. Aspect Roof Plumbing's main building sign is 4880 x 1220 mm, sized to span the top of the glass facade with tall, bold lettering." },
      { question: "What is an ACP sign?", answer: "ACP (aluminium composite panel) is a rigid, weatherproof sheet with two aluminium skins and a solid core. Printed with full-colour vinyl and laminate, it makes durable, cost-effective building signs that can be cut to any shape." },
      { question: "Should a trade business put its phone number on its building sign?", answer: "Yes, if people may need to call you straight away. Aspect Roof Plumbing's round logo sign includes the phone number around the badge, so anyone passing can call without searching online." },
      { question: "Do you make building signs for trade businesses?", answer: "Yes. Signs N' Wraps makes and installs building, warehouse and vehicle signage for trade businesses across Melbourne and Geelong, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Need signage for your building?", text: "Book a free signage consultation. We'll show you mockups on photos of your own building before anything is made." },
  },
  {
    slug: "manhari-group-backlit-brass-signage",
    metalCapability: true,
    title: "Manhari Group: Backlit Brass Signage for a Metal Recycler",
    seoTitle: "Backlit Brass Signage Melbourne | Manhari Group Case Study",
    metaDescription: "Two laser-cut 2 mm brass signs with warm white backlighting for Manhari Group, a Tottenham metal recycler: a 500 mm logo and 200 mm lettering.",
    summary: "Manhari Group, the scrap metal recycling and export business behind Manhari Recycling in Tottenham, wanted signage as premium as its brand. Signs N' Wraps and our signage partner Quick Signage made two backlit brass signs in 2 mm brass with warm white lighting, each featuring the 500 mm high round Manhari logo icon and 200 mm high MANHARI lettering.",
    client: "Manhari Group (Manhari Recycling)",
    industry: "Scrap metal recycling and export",
    location: "414 Somerville Rd, Tottenham VIC 3012",
    service: "Design, fabrication and lighting",
    signageTypes: "Backlit (halo-lit) brass sign",
    snapshot: [
      ["Client", "Manhari Group (manharirecycling.com.au)"], ["Industry", "Scrap metal recycling and export"], ["Location", "414 Somerville Rd, Tottenham VIC 3012"],
      ["Sign type", "Backlit (halo-lit) brass sign"], ["Material", "2 mm brass faces on white backlit letter bodies"], ["Lighting", "Warm white LED"], ["Quantity", "2"],
    ],
    highlights: [["2 mm brass", "laser-cut faces"], ["Warm white", "halo backlighting"], ["2 signs", "made to match"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Commercial signage",
    tags: ["signs", "signage", "neon"],
    services: ["Backlit brass sign, 2 mm brass, warm white light", "Logo icon, 500 mm high", "MANHARI lettering, 200 mm high", "Quantity: 2"],
    featured: { src: `${mhg}/manhari-group-illuminated-brass-ring-logo-sign.webp`, alt: "Illuminated Manhari Group round brass logo sign with warm white backlighting", width: 1350, height: 1800 },
    heroPosition: "center 40%",
    challenge: {
      title: "The brief: a sign worthy of a metal business",
      paragraphs: [
        "Manhari Recycling collects and recycles scrap metals, including steel, aluminium, copper and brass, and exports them overseas. Its logo, a gold-ringed globe with a container ship and Australia, with \"Reduce · Reuse · Recycle\" around the edge, tells that story.",
        "For a business that deals in metal every day, brass was the natural choice. The sign needed to:",
      ],
      needs: ["turn the round globe logo and the MANHARI wordmark into a premium metal sign", "glow softly at night without losing the brass finish", "be made twice, so both signs match exactly"],
      before: [],
    },
    design: {
      title: "Design: brass and warm light",
      intro: "The design combines two elements:",
      points: [
        { label: "Logo icon (500 mm high)", text: "the round Manhari Group badge." },
        { label: "MANHARI lettering (200 mm high)", text: "the bold wordmark, cut in brass." },
      ],
      finish: "We chose warm white backlighting because it brings out brass's golden tone. The LEDs sit behind the brass and shine onto the wall, so each shape is outlined by a soft halo of light while its face keeps the metal finish.",
    },
    specs: {
      title: "Sign specifications",
      columns: ["Detail", "Specification"],
      rows: [
        ["Sign type", "Illuminated backlit sign"], ["Material", "2 mm brass"], ["Lighting", "Warm white LED"],
        ["Logo icon", "500 mm high"], ["MANHARI lettering", "200 mm high"], ["Quantity", "2"],
      ],
    },
    production: {
      title: "Production: from brass sheet to backlit sign",
      intro: "Every part of these signs was built in the workshop. Here's how they came together.",
      paragraphs: [
        "1. Laser cutting the brass. The letter faces and the logo ring were cut from 2 mm brass sheet on a fibre laser, giving clean, precise edges.",
        "2. Building the letter bodies. Each letter has a white body, matched to its brass face and wired with warm white LEDs so the light shines out around it.",
        "3. Assembling the round logo. The full-colour globe logo is framed by a laser-cut brass ring, with a cut-out Australia shape for the centre of the badge.",
        "4. Mounting the lettering. The finished letters were mounted and wired, ready for installation. Both signs were made together, so they match exactly.",
      ],
      images: [
        { src: `${mhg}/fibre-laser-cutting-2mm-brass-close-up.webp`, alt: "Close-up of a fibre laser cutting 2 mm brass for the Manhari sign", width: 1800, height: 961 },
        { src: `${mhg}/fibre-laser-cutting-brass-sheet-for-sign.webp`, alt: "Fibre laser cutting a 2 mm brass sheet for the Manhari Group sign", ...mhgTall },
        { src: `${mhg}/laser-cut-brass-letter-faces-manhari.webp`, alt: "Laser-cut brass letter faces for the MANHARI sign", ...mhgTall },
        { src: `${mhg}/white-letter-bodies-with-led-wiring.webp`, alt: "White letter bodies with LED wiring for the Manhari backlit sign", ...mhgTall },
        { src: `${mhg}/brass-faced-backlit-letter-assembled.webp`, alt: "Brass-faced backlit letter assembled on its white body", ...mhgTall },
        { src: `${mhg}/manhari-group-printed-globe-logo-insert.webp`, alt: "Printed full-colour Manhari Group globe logo insert", ...mhgTall },
        { src: `${mhg}/brass-ring-and-australia-cut-out-logo-assembly.webp`, alt: "Laser-cut brass ring and Australia cut-out for the Manhari logo sign", ...mhgTall },
        { src: `${mhg}/manhari-brass-letter-faces-on-white-acrylic-bodies.webp`, alt: "Brass letter faces fitted to white acrylic letter bodies for the MANHARI sign", width: 1800, height: 1350 },
        { src: `${mhg}/manhari-brass-faced-letters-wired-for-backlighting.webp`, alt: "Brass-faced MANHARI letters wired for warm white backlighting", width: 1800, height: 1350 },
        { src: `${mhg}/manhari-brass-backlit-letters-har-close-up.webp`, alt: "Close-up of the brass-faced HAR letters of the MANHARI sign", width: 1800, height: 1350 },
        { src: `${mhg}/manhari-brass-backlit-lettering-full-set.webp`, alt: "The full set of MANHARI brass backlit letters laid out in the workshop", width: 1350, height: 1800 },
        { src: `${mhg}/manhari-brass-backlit-letters-on-mounting-board.webp`, alt: "MANHARI brass backlit letters mounted and wired on the board", width: 1800, height: 602 },
      ],
      video: { src: `${mhg}/manhari-brass-sign-production-video.mp4`, poster: `${mhg}/manhari-brass-sign-production-video-poster.webp`, title: "How the Manhari Group backlit brass sign was made", description: "Laser cutting the 2 mm brass, assembling the backlit letters and building the round Manhari Group logo in the workshop.", width: 720, height: 1280, duration: "PT45S", uploadDate: "2026-12-18" },
    },
    build: {
      title: "Lighting test in the workshop",
      intro: "Before installation, the round logo was switched on in the workshop to check the warm white halo all the way around the brass ring.",
      groups: [{ title: "The round logo, lit warm white", videos: [{ src: `${mhg}/manhari-brass-logo-lighting-test-workshop.mp4`, poster: `${mhg}/manhari-brass-logo-lighting-test-workshop-poster.webp`, title: "Manhari Group brass logo lighting test", description: "The round Manhari Group brass logo sign switched on in the workshop, glowing warm white around the brass ring.", width: 720, height: 1280, duration: "PT11S", uploadDate: "2026-12-18" }] }],
    },
    result: {
      title: "The result: premium branding in solid brass",
      paragraphs: ["Manhari Group now has two matching brass signs that glow warmly after dark and shine like polished metal by day. For a company built on recovering and recycling metals, a brass sign says exactly who they are.", "The video shows the finished logo and MANHARI lettering installed and lit on a marble feature wall."],
      after: [
        { src: `${mhg}/manhari-group-backlit-brass-logo-sign-warm-white-glow.webp`, alt: "Manhari Group round brass logo sign glowing with warm white backlighting", width: 1350, height: 1800 },
        { src: `${mhg}/manhari-group-brass-logo-sign-raised-lettering-lit.webp`, alt: "Raised brass lettering around the lit Manhari Group logo sign", width: 1350, height: 1800 },
        { src: `${mhg}/manhari-group-illuminated-brass-ring-logo-sign.webp`, alt: "Illuminated brass ring of the Manhari Group logo sign", width: 1350, height: 1800 },
      ],
      video: { src: `${mhg}/manhari-brass-signs-installed-lit-marble-wall.mp4`, poster: `${mhg}/manhari-brass-signs-installed-lit-marble-wall-poster.webp`, title: "Manhari Group brass signs installed and lit", description: "The finished Manhari Group brass logo and MANHARI lettering installed on a marble feature wall, glowing with warm white backlighting.", width: 478, height: 850, duration: "PT15S", uploadDate: "2026-12-18" },
    },
    why: {
      title: "Why backlit brass works for a premium brand",
      points: [
        { label: "Timeless material.", text: "Brass looks high-end and lasts for years." },
        { label: "Soft, elegant light.", text: "Backlighting creates a halo glow without glare." },
        { label: "Warm white suits brass.", text: "It brings out the metal's golden tone." },
        { label: "A material with meaning.", text: "For a metal recycler, brass is the brand itself." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Manhari Group, the two teams worked together on the design, fabrication and lighting."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What is a backlit brass sign?", answer: "A backlit brass sign has brass letters or a brass logo fixed off the wall, with LEDs behind them that shine onto the wall. The light creates a glowing halo around each shape, while the brass face keeps its rich metallic finish." },
      { question: "What thickness of brass is used for signs?", answer: "Manhari Group's signs use 2 mm brass, laser cut so it holds crisp edges on both the 500 mm logo icon and the 200 mm lettering." },
      { question: "Warm white or cool white lighting for a backlit sign?", answer: "Warm white suits brass and gold finishes because it brings out the metal's warm tone. Manhari Group's signs use warm white backlighting for a soft, premium glow." },
      { question: "Is brass a good material for business signage?", answer: "Yes. Brass looks premium, lasts for years and develops character over time. It is a popular choice for reception areas, building entrances and businesses that want a timeless, high-end look." },
      { question: "Do you make illuminated metal signs in Melbourne?", answer: "Yes. Signs N' Wraps designs and makes backlit brass, metal and illuminated signs from our Laverton North store, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Want a premium metal sign?", text: "Book a free signage consultation. We'll show you mockups and help you choose the right metal and lighting for your brand." },
  },
  {
    slug: "jims-tree-stump-removal-truck-signage",
    title: "Jim's Tree & Stump Removal: Truck Signage Built to Franchise Standards",
    seoTitle: "Truck Signage Melbourne | Jim's Tree & Stump Removal Case Study",
    metaDescription: "2050 x 1065 mm aluminium side panels, a windscreen banner and front vinyl lettering for a Jim's Tree & Stump Removal Fuso Canter truck.",
    summary: "Udit Kapoor's Jim's Tree & Stump Removal business needed its Mitsubishi Fuso Canter truck branded to match the Jim's network. Signs N' Wraps and our signage partner Quick Signage made 2050 x 1065 mm aluminium side panels with full-colour vinyl print for both sides of the truck body, a 1700 x 120 mm windscreen banner and 1440 x 120 mm black vinyl cut lettering across the front.",
    client: "Jim's Tree & Stump Removal",
    industry: "Tree and stump removal",
    location: "Melbourne, VIC",
    service: "Mockups, print, panel fabrication and installation",
    signageTypes: "Side panels, windscreen banner, front lettering",
    snapshot: [
      ["Client", "Jim's Tree & Stump Removal (Udit Kapoor)"], ["Industry", "Tree and stump removal"], ["Vehicle", "Mitsubishi Fuso Canter tipper with cage"],
      ["Graphics", "Side panels (both sides), windscreen banner, front lettering"], ["Service", "Mockups, print, panel fabrication and installation"],
    ],
    highlights: [["2050 x 1065 mm", "aluminium side panels"], ["Franchise", "Jim's brand standards"], ["Fuso Canter", "tipper truck"]],
    published: "2026-12-18",
    partner: { name: "Quick Signage", url: "https://quicksignage.com.au" },
    category: "Vehicle wraps",
    tags: ["wraps", "vehicle-wraps", "fleet"],
    services: ["Aluminium side panels with vinyl print, both sides (2050 x 1065 mm)", "Windscreen top banner, white vinyl print (1700 x 120 mm)", "Front lettering, black vinyl cut (1440 x 120 mm)", "Design, print and installation"],
    featured: { src: `${jims}/jims-tree-stump-removal-truck-side-panel-signage.webp`, alt: "Jim's Tree & Stump Removal yellow aluminium side panel on a Fuso Canter tipper truck", ...jimsWide },
    challenge: {
      title: "The challenge: a plain white truck in a branded network",
      paragraphs: [
        "Jim's is one of Australia's best-known franchise names, and customers recognise its trucks by the yellow branding. Udit's Fuso Canter tipper was plain white, and the cage sides were scuffed and worn from years of hard work, so it didn't look like part of the network.",
        "The truck needed:",
      ],
      needs: ["large, bright branding on both sides of the body", "the Jim's phone number and website, visible from a distance", "branding on the front, so it's recognised head-on and in mirrors", "signage that matches Jim's brand standards", "a clean, fresh look over the worn cage sides"],
      before: [
        { src: `${jims}/fuso-canter-truck-before-signage.webp`, alt: "Plain white Mitsubishi Fuso Canter truck before signage", width: 1086, height: 1448 },
        { src: `${jims}/fuso-canter-tipper-worn-body-before-signage.webp`, alt: "Worn white cage sides of the Fuso Canter tipper before signage", ...jimsWide },
        { src: `${jims}/fuso-canter-tipper-cage-side-before-truck-signage.webp`, alt: "Side of the Fuso Canter tipper cage before the aluminium panels", ...jimsWide },
      ],
    },
    mockups: {
      title: "Design and mockups",
      intro: "We prepared a mockup of each graphic on drawings of the truck, so Udit could check every size and position before production:",
      steps: [
        { label: "Side panels (2050 x 1065 mm, both sides)", text: "Jim's yellow background with the Jim's logo, \"Jim's Tree & Stump Removal\", the 131546 phone number, website and a list of services." },
        { label: "Windscreen banner (1700 x 120 mm)", text: "a black band across the top of the windscreen with the website in white." },
        { label: "Front lettering (1440 x 120 mm)", text: "\"Jim's Tree & Stump Removal\" in black vinyl cut on the white cab." },
      ],
      images: [
        { src: `${jims}/jims-tree-stump-removal-truck-side-panel-mockup-left.webp`, alt: "Mockup of the 2050 x 1065 mm aluminium side panel, left side of the truck", ...jimsMock },
        { src: `${jims}/jims-tree-stump-removal-truck-side-panel-mockup-right.webp`, alt: "Mockup of the 2050 x 1065 mm aluminium side panel, right side of the truck", ...jimsMock },
        { src: `${jims}/jims-tree-stump-removal-windshield-banner-mockup.webp`, alt: "Mockup of the 1700 x 120 mm windscreen banner with website", ...jimsMock },
        { src: `${jims}/jims-tree-stump-removal-truck-front-vinyl-mockup.webp`, alt: "Mockup of the 1440 x 120 mm front vinyl lettering on the Fuso Canter", ...jimsMock },
      ],
    },
    specs: {
      title: "Graphics specifications",
      columns: ["Graphic", "Size (W x H)", "Construction", "Quantity"],
      rows: [
        ["Side panels", "2050 x 1065 mm", "Aluminium sheet with vinyl print", "2 (one each side)"],
        ["Windscreen banner", "1700 x 120 mm", "Black band with white vinyl print", "1"],
        ["Front lettering", "1440 x 120 mm", "Black vinyl cut", "1"],
      ],
    },
    installation: {
      title: "Production and installation",
      paragraphs: [
        "The side panels were printed in full colour, then laid onto aluminium sheet in our workshop using a roller laminator, so the vinyl sits perfectly flat with no bubbles.",
        "Our installers then fitted the panels to both sides of the tipper cage, covering the worn sides completely. The windscreen banner went across the top of the glass, and the black vinyl lettering was applied across the front of the cab.",
      ],
      images: [
        { src: `${jims}/applying-printed-vinyl-to-aluminium-truck-panel.webp`, alt: "Applying the printed Jim's vinyl to an aluminium truck panel with a roller laminator", ...jimsTall },
        { src: `${jims}/installing-aluminium-side-panel-on-jims-truck.webp`, alt: "Two installers lifting the aluminium side panel into place on the Jim's truck", ...jimsTall },
        { src: `${jims}/fitting-jims-tree-stump-removal-truck-side-sign.webp`, alt: "Fitting the Jim's Tree & Stump Removal side panel to the tipper cage", ...jimsTall },
        { src: `${jims}/applying-windscreen-banner-to-fuso-canter.webp`, alt: "Installer applying the windscreen banner to the Fuso Canter from a ladder", ...jimsTall },
      ],
      video: { src: `${jims}/jims-truck-side-panel-assembly-video.mp4`, poster: `${jims}/jims-truck-side-panel-assembly-video-poster.webp`, title: "Laying the Jim's printed vinyl onto the aluminium side panel", description: "The printed Jim's Tree & Stump Removal vinyl being laid onto an aluminium truck side panel in the workshop.", width: 720, height: 1280, duration: "PT17S", uploadDate: "2026-12-18" },
    },
    result: {
      title: "The result: a truck that's part of the network",
      paragraphs: ["The worn white tipper now looks like a proper Jim's truck. Bright yellow panels on both sides carry the Jim's logo, the 131546 phone number, the website and the full service list: tree removal, tree pruning, stump grinding, tree assessment and mulching. From the front, the windscreen banner shows www.jimstrees.com.au and the cab reads \"Jim's Tree & Stump Removal\"."],
      after: [
        { src: `${jims}/jims-tree-stump-removal-truck-side-panel-signage.webp`, alt: "Jim's Tree & Stump Removal yellow side panel on the Fuso Canter tipper", ...jimsWide },
        { src: `${jims}/jims-tree-stump-removal-tipper-truck-side-sign.webp`, alt: "Jim's Tree & Stump Removal side sign on the passenger side of the tipper truck", ...jimsWide },
        { src: `${jims}/jims-tree-stump-removal-truck-front-and-windscreen-banner.webp`, alt: "Front of the Fuso Canter with the jimstrees.com.au windscreen banner and black vinyl lettering", ...jimsTall },
        { src: `${jims}/jims-tree-stump-removal-fuso-truck-front-signage.webp`, alt: "Jim's Tree & Stump Removal lettering on the front of the Fuso Canter", width: 1050, height: 1498 },
      ],
    },
    why: {
      title: "Why truck signage works for a franchise",
      points: [
        { label: "Instant recognition.", text: "Customers already know the brand, so a branded truck builds trust straight away." },
        { label: "Big panels, big visibility.", text: "The truck body is the largest advertising space a tradie owns." },
        { label: "Easy to call.", text: "A short, memorable phone number on the side panels turns attention into jobs." },
        { label: "A fresh look for an older truck.", text: "Aluminium panels cover worn or damaged body sides and can be replaced later without touching the truck itself." },
      ],
    },
    partnerSection: {
      title: "Built with our signage partner, Quick Signage",
      paragraphs: ["Signs N' Wraps is a proud partner of Quick Signage. For Jim's Tree & Stump Removal, the two teams worked together on the mockups, printing, panel fabrication and installation."],
    },
    // Word for word with the FAQPage structured data.
    faqs: [
      { question: "What signage suits a tray or body truck?", answer: "Large side panels on the truck body give the most visibility, because they are the biggest flat surfaces. Add a windscreen banner and front lettering so the truck is recognised head-on. Jim's Tree & Stump Removal's Fuso Canter has all three." },
      { question: "Why use aluminium panels instead of applying vinyl straight to the truck?", answer: "Aluminium sheet panels give a flat, rigid surface for the printed graphics, which suits truck bodies with ribs, rails or uneven sides. The panels can also be removed or replaced later without touching the truck's paint." },
      { question: "Can you make vehicle signage that follows franchise brand guidelines?", answer: "Yes. Franchise vehicles need the right logo, colours and contact details in the right place. For Jim's Tree & Stump Removal we used the brand's yellow, the Jim's logo, phone number and website so the truck matches the rest of the network." },
      { question: "What is a windscreen banner?", answer: "A windscreen banner is a strip of vinyl across the top of the windscreen, usually carrying the website or business name. Jim's truck has a 1700 x 120 mm black band with white website text." },
      { question: "Do you do truck signage in Melbourne?", answer: "Yes. Signs N' Wraps designs and installs truck, ute and fleet signage from our Laverton North store, working with our signage partner, Quick Signage." },
    ],
    reels: [],
    cta: { title: "Need your truck or fleet branded?", text: "Book a free vehicle signage consultation. We'll show you a mockup on your own vehicle before anything is printed." },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug);

/** Case studies tagged for a page, newest first. */
export const caseStudiesFor = (tag: string, limit = 3) => caseStudies.filter((item) => item.tags.includes(tag)).sort((a, b) => b.published.localeCompare(a.published)).slice(0, limit);

/** Every mock-up we made for a client (newest case study first), for showcases such as /sign-here. */
export const caseStudyMockups = () => [...caseStudies].sort((a, b) => b.published.localeCompare(a.published))
  .flatMap((study) => (study.mockups?.images ?? []).map((image) => ({ ...image, client: study.client.replace(/ Pty Ltd$/i, ""), slug: study.slug })));
