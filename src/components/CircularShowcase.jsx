/**
 * CircularShowcase — premium cinematic scroll-driven circular food showcase
 *
 * Architecture:
 *  • ONE rotating ring container holds the graphic + all labels as children
 *  • Each label inner-wrapper counter-rotates by -ring_total so text stays upright
 *  • LABEL_ANGLES[i] = -90 - i×DEG  →  CW ring rotation brings each item to top
 *  • A fixed indicator dot (NOT inside ring) marks the active top position
 *  • Left / right SVG panels float via separate ambient GSAP loops (y + scale)
 *  • Scroll timeline drives ring, labels, plates, left/right, text, BGs — all in sync
 */

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ─── SVG asset imports ───────────────────────────────────────────────────── */
import s1c from "../tcc/slide1/slide1.svg";
import s1l from "../tcc/slide1/slide1-left.svg";
import s1r from "../tcc/slide1/slide1-right.svg";

import s2c from "../tcc/slide2/slide2.svg";
import s2l from "../tcc/slide2/slide2-left.svg";
import s2r from "../tcc/slide2/slide2-right.svg";

import s3c from "../tcc/slide3/slide3.svg";
import s3l from "../tcc/slide3/slide3-left.svg";
import s3r from "../tcc/slide3/slide3-right.svg";

import s4c from "../tcc/slide4/slide4.svg";
import s4l from "../tcc/slide4/slide4-left.svg";
import s4r from "../tcc/slide4/slide4-right.svg";

import s5c from "../tcc/slide5/slide5.svg";
import s5l from "../tcc/slide5/slide5-left.svg";
import s5r from "../tcc/slide5/slide5-right.svg";

import s6c from "../tcc/slide6/slide6.svg";
import s6l from "../tcc/slide6/slide6-left.svg";
import s6r from "../tcc/slide6/slide6-right.svg";

import s7c from "../tcc/slide7/slide7.svg";
import s7l from "../tcc/slide7/slide7-left.svg";
import s7r from "../tcc/slide7/slide7-right.svg";

gsap.registerPlugin(ScrollTrigger);

/* ─── Slide data — single source of truth for all UI ─────────────────────── */
const SLIDES = [
  {
    id: 1,
    label:    "Beef Brisket & Chicken",
    subtitle: "Main Course",
    desc:     "Slow-smoked brisket meets tender marinated chicken, carved tableside with our signature house glaze and seasonal garden accompaniments.",
    center:   s1c,
    left:     s1l,
    right:    s1r,
    bg:       "radial-gradient(ellipse at 22% 0%, #e88560 0%, #c05a30 38%, #7a2e10 68%, #2d0e04 100%)",
    glowL:    "rgba(255,150,100,0.45)",
    glowR:    "rgba(220,90,30,0.35)",
    accent:   "#e07848",
    imgScale: 1.0,
  },
  {
    id: 2,
    label:    "Cupcakes",
    subtitle: "Sweet Treats",
    desc:     "Individually crafted cupcakes crowned with rich piped frosting and artisanal toppings — light, moist, and endlessly customisable.",
    center:   s2c,
    left:     s2l,
    right:    s2r,
    bg:       "radial-gradient(ellipse at 22% 0%, #c8604a 0%, #8b3028 38%, #5c1a18 68%, #1e0808 100%)",
    glowL:    "rgba(200,90,70,0.42)",
    glowR:    "rgba(140,45,30,0.32)",
    accent:   "#c06050",
    imgScale: 1.0,
  },
  {
    id: 3,
    label:    "Mexican Char Grilled",
    subtitle: "Chef's Special",
    desc:     "Bold charred flavours meet smoky spices in this Mexican-inspired platter of char-grilled meats with vibrant house salsas.",
    center:   s3c,
    left:     s3l,
    right:    s3r,
    bg:       "radial-gradient(ellipse at 22% 0%, #484848 0%, #2c2c2c 38%, #181818 68%, #080808 100%)",
    glowL:    "rgba(120,120,120,0.38)",
    glowR:    "rgba(70,70,70,0.28)",
    accent:   "#888888",
    imgScale: 1.0,
  },
  {
    id: 4,
    label:    "Chicken Tikka Skewers",
    subtitle: "Street Food",
    desc:     "Flame-grilled skewers of tender chicken in aromatic yogurt marinade, served alongside fragrant basmati and house chutneys.",
    center:   s4c,
    left:     s4l,
    right:    s4r,
    bg:       "radial-gradient(ellipse at 22% 0%, #f08040 0%, #c04810 38%, #882a00 68%, #3a1000 100%)",
    glowL:    "rgba(255,160,80,0.45)",
    glowR:    "rgba(200,70,10,0.35)",
    accent:   "#e7601a",
    imgScale: 1.0,
  },
  {
    id: 5,
    label:    "Brownies",
    subtitle: "Signature Desserts",
    desc:     "Dense, fudgy brownies with a crackly top and molten chocolate centre — rich, indulgent, and impossible to resist.",
    center:   s5c,
    left:     s5l,
    right:    s5r,
    bg:       "radial-gradient(ellipse at 22% 0%, #2a3d5e 0%, #162438 38%, #0a1428 68%, #040810 100%)",
    glowL:    "rgba(60,100,160,0.40)",
    glowR:    "rgba(20,50,100,0.30)",
    accent:   "#4a7095",
    imgScale: 1.0,
  },
  {
    id: 6,
    label:    "Antipasto Platter",
    subtitle: "Artisan Boards",
    desc:     "A curated Italian antipasto board of cured meats, marinated vegetables, olives, and artisan cheeses for refined occasions.",
    center:   s6c,
    left:     s6l,
    right:    s6r,
    bg:       "radial-gradient(ellipse at 22% 0%, #506845 0%, #2d4228 38%, #182218 68%, #080e08 100%)",
    glowL:    "rgba(100,160,90,0.38)",
    glowR:    "rgba(50,100,45,0.28)",
    accent:   "#6a9870",
    imgScale: 1.415,
  },
  {
    id: 7,
    label:    "Bacon Shrimp",
    subtitle: "Premium Seafood",
    desc:     "Succulent shrimp wrapped in crispy smoky bacon, finished with a zesty citrus glaze and aromatic herb-infused butter.",
    center:   s7c,
    left:     s7l,
    right:    s7r,
    bg:       "radial-gradient(ellipse at 22% 0%, #c88840 0%, #8a5818 38%, #583800 68%, #221600 100%)",
    glowL:    "rgba(210,160,60,0.42)",
    glowR:    "rgba(160,100,20,0.32)",
    accent:   "#c08828",
    imgScale: 1.415,
  },
];

/* ─── Geometry constants ──────────────────────────────────────────────────── */
const TOTAL = SLIDES.length;   // 7

/*
 * CSS LAYOUT TOKENS
 * RING_SIZE / RING_MT control both the static arc and the label SVG (same element).
 * LABEL_R_PCT > 50 puts labels OUTSIDE the ring border (ring border is at radius 50).
 * ARC spans only the top portion: START_ANGLE → END_ANGLE (both measured CW from right,
 * so -160° = upper-left, -20° = upper-right, passing through -90° = 12 o'clock).
 */
const RING_SIZE       = "min(92vw, 92vh)";
const RING_MT         = `calc(${RING_SIZE} * 0.02)`;
const PLATE           = "clamp(700px, 72vw, 880px)";
const PLATE_TOP       = "96vh";
const LABEL_R_PCT     = 56;    // > 50 → labels sit outside the ring border
const START_ANGLE_DEG = -160;  // upper-left
const END_ANGLE_DEG   = -20;   // upper-right
const LABEL_PAD       = 8;     // % inset from each arc end so edge labels don't clip

/* ─── Component ──────────────────────────────────────────────────────────── */
export default function CircularShowcase() {
  const wrapperRef   = useRef(null);
  const stickyRef    = useRef(null);
  const dotGroupRef  = useRef(null);  // SVG <g> for the active dot — GSAP animates transform attr
  const labelRefs    = useRef([]);    // SVG <text> elements — GSAP animates opacity only

  /* Content layers */
  const bgRefs          = useRef([]);
  const glowLRefs       = useRef([]);
  const glowRRefs       = useRef([]);
  const plateViewportRef = useRef(null);  // ONE shared container — GSAP owns y/scale
  const plateRefs       = useRef([]);     // inner imgs — GSAP owns opacity only
  const leftRefs        = useRef([]);     // left floating SVG per slide
  const rightRefs       = useRef([]);     // right floating SVG per slide
  const titleRefs       = useRef([]);
  const descRefs        = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── 1. Initial states ───────────────────────────────────────────────── */
      /* Active dot starts at label 0 — inset by LABEL_PAD from arc start */
      {
        const pct = LABEL_PAD / 100;
        const rad = (START_ANGLE_DEG + pct * (END_ANGLE_DEG - START_ANGLE_DEG)) * Math.PI / 180;
        const x   = (50 + 50 * Math.cos(rad)).toFixed(3);
        const y   = (50 + 50 * Math.sin(rad)).toFixed(3);
        gsap.set(dotGroupRef.current, { attr: { transform: `translate(${x}, ${y})` } });
      }

      labelRefs.current.forEach((el, i) => {
        gsap.set(el, { opacity: i === 0 ? 1 : 0.45 });
      });

      /* ── 2. Initial states for ALL content layers (incl. slide 0) ────────── */
      /*
       * plateViewportRef owns ALL plate motion (y / scale).
       * Individual plateRefs own only opacity — no nested transform parents.
       * Slide 0 must be explicitly owned by GSAP from frame 0 to prevent
       * a transform jump when the first outgoing tween fires.
       */
      gsap.set(plateViewportRef.current, { y: 0, scale: 1, rotation: 0, transformOrigin: "50% 50%" });
      gsap.set(plateRefs.current[0], { opacity: 1 });
      gsap.set(titleRefs.current[0], { opacity: 1, y: 0 });
      gsap.set(descRefs.current[0],  { opacity: 1, y: 0 });
      gsap.set(leftRefs.current[0],  { opacity: 1, x: 0 });
      gsap.set(rightRefs.current[0], { opacity: 1, x: 0 });

      for (let i = 1; i < TOTAL; i++) {
        gsap.set(bgRefs.current[i],    { opacity: 0 });
        gsap.set(glowLRefs.current[i], { opacity: 0 });
        gsap.set(glowRRefs.current[i], { opacity: 0 });
        gsap.set(plateRefs.current[i], { opacity: 0 });
        gsap.set(titleRefs.current[i], { opacity: 0, y: 18 });
        gsap.set(descRefs.current[i],  { opacity: 0, y: 14 });
        gsap.set(leftRefs.current[i],  { opacity: 0, x: "-70vw" });
        gsap.set(rightRefs.current[i], { opacity: 0, x:  "70vw" });
      }

      /* ── 3. Ambient float loops for left/right panels ───────────────────── */
      /*
       * These perpetual tweens animate ONLY `y` and `scale` on each panel.
       * The scroll timeline uses `opacity` and `x` — no property overlap,
       * so GSAP composes them cleanly (no conflict, no snapping).
       *
       * Each slide gets slightly different timing for organic variety.
       */
      leftRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y:        -18,
          scale:    1.022,
          duration: 3.0 + i * 0.14,
          ease:     "sine.inOut",
          yoyo:     true,
          repeat:   -1,
          delay:    i * 0.22,
        });
      });

      rightRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y:        -14,
          scale:    1.018,
          duration: 2.7 + i * 0.11,
          ease:     "sine.inOut",
          yoyo:     true,
          repeat:   -1,
          delay:    i * 0.22 + 0.6,
        });
      });

      /* ── 4. Scroll-driven master timeline ───────────────────────────────── */
      /*
       * Scroll maps 0→1 over the full section height (TOTAL × 100 vh).
       * Each step occupies 1 time-unit; the timeline has TOTAL-1 steps.
       * Every tween uses the same `at` position → perfect synchronisation.
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger:             wrapperRef.current,
          start:               "top top",
          end:                 "bottom bottom",
          scrub:               1.5,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 0; i < TOTAL - 1; i++) {
        const at  = i;      // absolute timeline position
        const OUT = 0.34;   // outgoing duration
        const IN  = 0.44;   // incoming duration
        const MID = 0.50;   // crossfade midpoint

        /* ── ACTIVE DOT: sweeps to next label — same inset formula as startOffset ─ */
        {
          const pct  = (LABEL_PAD + ((i + 1) / (TOTAL - 1)) * (100 - 2 * LABEL_PAD)) / 100;
          const rad  = (START_ANGLE_DEG + pct * (END_ANGLE_DEG - START_ANGLE_DEG)) * Math.PI / 180;
          const dotX = (50 + 50 * Math.cos(rad)).toFixed(3);
          const dotY = (50 + 50 * Math.sin(rad)).toFixed(3);
          tl.to(dotGroupRef.current, {
            attr: { transform: `translate(${dotX}, ${dotY})` },
            duration: 1, ease: "power2.inOut",
          }, at);
        }

        /* ── LABELS: static positions, only opacity changes ──────────────── */
        tl.to(labelRefs.current[i],     { opacity: 0.45, duration: 0.36 }, at + 0.08);
        tl.to(labelRefs.current[i + 1], { opacity: 1,    duration: 0.42 }, at + MID + 0.06);

        /* ── BACKGROUNDS ──────────────────────────────────────────────────── */
        tl.to(bgRefs.current[i],     { opacity: 0, duration: 0.62 }, at + 0.10);
        tl.to(bgRefs.current[i + 1], { opacity: 1, duration: 0.62 }, at + 0.10);

        /* ── GLOW BLOBS ───────────────────────────────────────────────────── */
        tl.to(glowLRefs.current[i],     { opacity: 0, duration: 0.50 }, at + 0.12);
        tl.to(glowLRefs.current[i + 1], { opacity: 1, duration: 0.50 }, at + 0.12);
        tl.to(glowRRefs.current[i],     { opacity: 0, duration: 0.50 }, at + 0.12);
        tl.to(glowRRefs.current[i + 1], { opacity: 1, duration: 0.50 }, at + 0.12);

        /* ── LEFT FLOATING PANEL ─────────────────────────────────────────── */
        /* opacity + x only — y/scale owned by the ambient float loop */
        tl.to(leftRefs.current[i],     { opacity: 0, x: "-70vw", duration: OUT, ease: "power2.in"   }, at + 0.04);
        tl.to(leftRefs.current[i + 1], { opacity: 1, x: 0,      duration: IN,  ease: "expo.out"    }, at + MID - 0.06);

        /* ── RIGHT FLOATING PANEL ────────────────────────────────────────── */
        tl.to(rightRefs.current[i],     { opacity: 0, x: "70vw", duration: OUT, ease: "power2.in"  }, at + 0.04);
        tl.to(rightRefs.current[i + 1], { opacity: 1, x: 0,      duration: IN,  ease: "expo.out"   }, at + MID - 0.06);

        /* ── CENTER PLATE ────────────────────────────────────────────────── */
        /*
         * Container handles ALL motion — one transform parent, no nesting.
         * Tweens fire at BOTH transitions so the container animates out then in
         * as each new img opacity cross-fades beneath it.
         */
        /* Pure CW rotation — 45° per slide, smooth ease, instant swap at midpoint */
        tl.to(plateViewportRef.current, {
          rotation: (i + 1) * 45,
          duration: 1,
          ease:     "power2.inOut",
        }, at);
        /* Instant image swap at the midpoint of the rotation */
        tl.set(plateRefs.current[i],     { opacity: 0 }, at + 0.5);
        tl.set(plateRefs.current[i + 1], { opacity: 1 }, at + 0.5);

        /* ── TEXT ─────────────────────────────────────────────────────────── */
        tl.to(
          [titleRefs.current[i], descRefs.current[i]],
          { opacity: 0, y: -20, duration: OUT, ease: "power2.in"  },
          at + 0.05
        );
        tl.to(
          [titleRefs.current[i + 1], descRefs.current[i + 1]],
          { opacity: 1, y: 0,   duration: IN,  ease: "power3.out" },
          at + MID + 0.10
        );
      }

    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  /* ─── JSX ───────────────────────────────────────────────────────────────── */
  return (
    /*
     * Scroll driver — height = TOTAL × 100 vh gives each slide one full
     * viewport height of scroll runway before the next transition begins.
     */
    <section
      ref={wrapperRef}
      style={{ height: `${TOTAL * 100}vh` }}
      className="relative"
    >
      {/* ── Sticky viewport ───────────────────────────────────────────────── */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          fontFamily: "Inter, sans-serif",
          willChange: "transform",      // hint compositor
        }}
      >

        {/* ── Background gradient layers ─────────────────────────────────── */}
        <div className="absolute inset-0">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.id}
              ref={(el) => (bgRefs.current[i] = el)}
              className="absolute inset-0"
              style={{ background: slide.bg }}
            />
          ))}
        </div>

        {/* ── Atmospheric glow blobs ────────────────────────────────────── */}
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Left glow — warm accent light */}
            <div
              ref={(el) => (glowLRefs.current[i] = el)}
              className="absolute rounded-full"
              style={{
                width:      "44vw",
                height:     "44vw",
                top:        "-15%",
                left:       "-10%",
                background: `radial-gradient(ellipse, ${slide.glowL} 0%, transparent 70%)`,
                filter:     "blur(60px)",
                opacity:    i === 0 ? 1 : 0,
              }}
            />
            {/* Right glow — deep shadow accent */}
            <div
              ref={(el) => (glowRRefs.current[i] = el)}
              className="absolute rounded-full"
              style={{
                width:      "40vw",
                height:     "40vw",
                top:        "-10%",
                right:      "-8%",
                background: `radial-gradient(ellipse, ${slide.glowR} 0%, transparent 70%)`,
                filter:     "blur(70px)",
                opacity:    i === 0 ? 1 : 0,
              }}
            />
          </div>
        ))}

        {/* ── LEFT floating ingredient panels ───────────────────────────── */}
        {/*
         * Each slide has its own SVG positioned here.
         * The ambient float loop (in useEffect) applies y / scale.
         * The scroll timeline applies opacity / x for transitions.
         * These properties don't overlap → no GSAP conflict.
         */}
        <div
          className="absolute pointer-events-none"
          style={{
            left:   "-3vw",
            top:    0,
            width:  "36vw",
            height: "72vh",
            zIndex: 5,
          }}
        >
          {SLIDES.map((slide, i) => (
            <img
              key={slide.id}
              ref={(el) => (leftRefs.current[i] = el)}
              src={slide.left}
              alt=""
              draggable={false}
              style={{
                position:     "absolute",
                inset:        0,
                width:        "100%",
                height:       "100%",
                objectFit:    "contain",
                objectPosition: "left top",
                opacity:      i === 0 ? 1 : 0,
                willChange:   "transform, opacity",
              }}
            />
          ))}
        </div>

        {/* ── RIGHT floating ingredient panels ──────────────────────────── */}
        <div
          className="absolute pointer-events-none"
          style={{
            right:  "-3vw",
            top:    0,
            width:  "36vw",
            height: "72vh",
            zIndex: 5,
          }}
        >
          {SLIDES.map((slide, i) => (
            <img
              key={slide.id}
              ref={(el) => (rightRefs.current[i] = el)}
              src={slide.right}
              alt=""
              draggable={false}
              style={{
                position:       "absolute",
                inset:          0,
                width:          "100%",
                height:         "100%",
                objectFit:      "contain",
                objectPosition: "right top",
                opacity:        i === 0 ? 1 : 0,
                willChange:     "transform, opacity",
              }}
            />
          ))}
        </div>

        {/* ── Static navigation arc — ring border + active dot + labels ─── */}
        {/*
         * ONE SVG element. Never rotated. Never touched by GSAP (except the
         * <g ref={dotGroupRef}> whose transform attr is animated by GSAP).
         *
         * ViewBox 0-100 coords:
         *   • Ring border:  <circle r="50">  (fills the container)
         *   • Label path:   radius LABEL_R_PCT (56 > 50 → outside the border)
         *   • Active dot:   radius 50 (on the ring border), GSAP moves it
         *
         * All labels have FIXED startOffset = i × DEG/360 × 100%.
         * They never move. Only opacity changes per scroll step.
         */}
        <svg
          className="absolute pointer-events-none"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width:      RING_SIZE,
            height:     RING_SIZE,
            left:       "50%",
            top:        "50%",
            marginLeft: `calc(${RING_SIZE} / -2)`,
            marginTop:  RING_MT,
            overflow:   "visible",
            zIndex:     12,
          }}
        >
          <defs>
            {/* Label orbit: top semi-circle only, START_ANGLE to END_ANGLE at LABEL_R_PCT */}
            <path
              id="tcc-label-ring"
              d={(() => {
                const toRad = deg => deg * Math.PI / 180;
                const sx = (50 + LABEL_R_PCT * Math.cos(toRad(START_ANGLE_DEG))).toFixed(3);
                const sy = (50 + LABEL_R_PCT * Math.sin(toRad(START_ANGLE_DEG))).toFixed(3);
                const ex = (50 + LABEL_R_PCT * Math.cos(toRad(END_ANGLE_DEG))).toFixed(3);
                const ey = (50 + LABEL_R_PCT * Math.sin(toRad(END_ANGLE_DEG))).toFixed(3);
                return `M ${sx} ${sy} A ${LABEL_R_PCT} ${LABEL_R_PCT} 0 0 1 ${ex} ${ey}`;
              })()}
            />
          </defs>

          {/* Static white full ring — never rotated */}
          <circle
            cx="50" cy="50" r="50"
            fill="none"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="0.22"
            style={{ filter: "drop-shadow(0 0 4px rgba(255,255,255,0.12))" }}
          />

          {/* Active dot — GSAP animates the transform attr to move it along the ring */}
          <g ref={dotGroupRef}>
            <circle cx="0" cy="0" r="2.8"
              fill="rgba(255,255,255,0.10)"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth="0.45"
              style={{ filter: "drop-shadow(0 0 2px rgba(255,255,255,0.5))" }}
            />
            <circle cx="0" cy="0" r="1.4"
              fill="#fff"
              style={{ filter: "drop-shadow(0 0 3px rgba(255,255,255,0.98))" }}
            />
          </g>

          {/* Static curved labels — fixed positions, only opacity animated */}
          {SLIDES.map((slide, i) => {
            /* Inset by LABEL_PAD from each end so edge labels aren't clipped */
            const offset = (LABEL_PAD + (i / (TOTAL - 1)) * (100 - 2 * LABEL_PAD)).toFixed(2);
            return (
              <text
                key={slide.id}
                ref={(el) => (labelRefs.current[i] = el)}
                fontSize="1.2"
                fontFamily="Inter, sans-serif"
                fontWeight="500"
                letterSpacing="0.04"
                fill="#fff"
                style={{ opacity: i === 0 ? 1 : 0.45 }}
              >
                <textPath
                  href="#tcc-label-ring"
                  startOffset={`${offset}%`}
                  textAnchor="middle"
                >
                  {slide.label.toUpperCase()}
                </textPath>
              </text>
            );
          })}
        </svg>

        {/* ── Centre content: brand + text + plate ─────────────────────── */}
        <div
          className="absolute inset-0 flex flex-col items-center"
          style={{
            paddingTop: "clamp(3.5rem, 9vh, 7rem)",
            zIndex:     10,
          }}
        >
          {/* Brand lockup */}
          <div
            style={{
              display:      "flex",
              alignItems:   "center",
              gap:          "0.7rem",
              marginBottom: "clamp(1rem, 3vh, 2rem)",
            }}
          >
            <div
              style={{
                width:          "2.1rem",
                height:         "2.1rem",
                borderRadius:   "0.5rem",
                background:     "#1c1917",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                fontSize:       "0.85rem",
                fontWeight:     700,
                color:          "#fff",
                letterSpacing:  "-0.04em",
                flexShrink:     0,
              }}
            >
              TC
            </div>
            <span
              style={{
                fontSize:      "clamp(0.85rem, 1.5vw, 1.18rem)",
                fontWeight:    600,
                letterSpacing: "-0.03em",
                color:         "#fff",
              }}
            >
              The Catering Company
            </span>
          </div>

          {/* ── Stacked title blocks (cross-faded) ─────────────────────── */}
          <div
            className="relative w-full"
            style={{ height: "clamp(6rem, 12vh, 10rem)" }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={slide.id}
                ref={(el) => (titleRefs.current[i] = el)}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                {/* Subtitle / category tag */}
                <span
                  style={{
                    fontSize:      "clamp(0.88rem, 1.40vw, 1.10rem)",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color:         slide.accent,
                    fontWeight:    600,
                    filter:        "brightness(1.55)",
                    marginBottom:  "0.5rem",
                    display:       "block",
                  }}
                >
                  {slide.subtitle}
                </span>
                {/* Main title */}
                <h2
                  style={{
                    fontFamily:    "'Instrument Serif', serif",
                    fontSize:      "clamp(2.2rem, 4.6vw, 3.8rem)",
                    fontWeight:    400,
                    color:         "#fff",
                    letterSpacing: "0.012em",
                    lineHeight:    1.10,
                    margin:        0,
                  }}
                >
                  {slide.label}
                </h2>
              </div>
            ))}
          </div>

          {/* ── Stacked description blocks ─────────────────────────────── */}
          <div
            className="relative w-full"
            style={{
              height:    "clamp(5rem, 10vh, 8rem)",
              marginTop: "0.6rem",
            }}
          >
            {SLIDES.map((slide, i) => (
              <p
                key={slide.id}
                ref={(el) => (descRefs.current[i] = el)}
                className="absolute inset-0 flex items-center justify-center text-center"
                style={{
                  opacity:       i === 0 ? 1 : 0,
                  fontSize:      "clamp(1.25rem, 1.95vw, 1.6rem)",
                  lineHeight:    1.70,
                  color:         "rgba(255,255,255,0.62)",
                  fontWeight:    300,
                  letterSpacing: "0.018em",
                  maxWidth:      "min(500px, 82vw)",
                  margin:        "0 auto",
                  padding:       "0 1rem",
                }}
              >
                {slide.desc}
              </p>
            ))}
          </div>

        </div>

        {/* ── Single PlateViewport — ONE shared container, stacked images ── */}
        {/*
         * One container controls size / position / centering.
         * GSAP animates this container for y / scale (motion).
         * Images inside fill the container and are animated for opacity only.
         * Per-slide imgScale corrects SVG viewBox canvas differences so every
         * food illustration renders at the same visual size.
         *
         * marginLeft / marginTop centre without CSS transform so GSAP owns
         * the transform property on this element without conflict.
         */}
        <div
          ref={plateViewportRef}
          className="absolute pointer-events-none"
          style={{
            top:             PLATE_TOP,
            left:            "50%",
            width:           PLATE,
            height:          PLATE,
            marginLeft:      `calc(${PLATE} / -2)`,
            marginTop:       `calc(${PLATE} / -2)`,
            overflow:        "visible",
            zIndex:          8,
            transformOrigin: "center center",
            willChange:      "transform",
          }}
        >
          {SLIDES.map((slide, i) => (
            <img
              key={slide.id}
              ref={(el) => (plateRefs.current[i] = el)}
              src={slide.center}
              alt={slide.label}
              draggable={false}
              style={{
                position:        "absolute",
                inset:           0,
                width:           "100%",
                height:          "100%",
                objectFit:       "contain",
                opacity:         i === 0 ? 1 : 0,
                transform:       `scale(${slide.imgScale ?? 1})`,
                transformOrigin: "center center",
                filter:          "drop-shadow(0 24px 56px rgba(0,0,0,0.65))",
                willChange:      "opacity",
              }}
            />
          ))}
        </div>

        {/* ── Scroll hint ────────────────────────────────────────────────── */}
        <div
          className="absolute pointer-events-none flex flex-col items-center"
          style={{
            bottom:    "1.5rem",
            left:      "50%",
            transform: "translateX(-50%)",
            gap:       "0.4rem",
            color:     "rgba(255,255,255,0.35)",
            zIndex:    15,
          }}
        >
          <span
            style={{
              fontSize:      "0.58rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
            }}
          >
            Scroll to explore
          </span>
          <div
            style={{
              width:      "1px",
              height:     "32px",
              background: "linear-gradient(to bottom, rgba(255,255,255,0.30), transparent)",
            }}
          />
        </div>

      </div>
    </section>
  );
}
