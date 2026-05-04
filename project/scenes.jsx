// scenes.jsx — Suhail company profile video, 9:16 4K (2160×3840)
// All dimensions are designed at 2160 wide. Type sizes scale up accordingly.

const INK = '#0E1216';      // near-black, slight blue
const CREAM = '#F2EDE2';    // warm paper
const PAPER = '#EDE6D6';    // slightly deeper paper
const GOLD = '#B68A4E';     // canopus gold (restrained, antique)
const GOLD_SOFT = '#C9A572';
const RULE = 'rgba(14, 18, 22, 0.22)';
const RULE_LIGHT = 'rgba(14, 18, 22, 0.12)';
const MUTE = 'rgba(14, 18, 22, 0.55)';

const SERIF = '"Cormorant Garamond", "Cormorant", "EB Garamond", "Times New Roman", serif';
const SANS = '"Inter Tight", "Inter", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

// ─── Helpers ───────────────────────────────────────────────────────────────

// Subtle paper grain overlay using CSS data-url SVG
const PAPER_GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0 0.09  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`
)}")`;

function PaperBg({ tone = CREAM, vignette = true }) {
  return (
    <React.Fragment>
      <div style={{ position: 'absolute', inset: 0, background: tone }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: PAPER_GRAIN,
        backgroundSize: '400px 400px',
        mixBlendMode: 'multiply',
        opacity: 0.55,
      }}/>
      {vignette && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(14,18,22,0.18) 100%)',
          pointerEvents: 'none',
        }}/>
      )}
    </React.Fragment>
  );
}

// Letter-by-letter reveal for serif words. Each glyph fades + drifts up.
function RevealLine({
  text, x, y, size, color = INK, weight = 400,
  font = SERIF, italic = false, letterSpacing = '-0.005em',
  start = 0, perChar = 0.025, charDur = 0.7, align = 'left',
  lineHeight = 1.05, maxWidth,
}) {
  const { localTime } = useSprite();
  const t0 = localTime - start;

  const chars = [...text];
  const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';

  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translate(${tx}, 0)`,
      fontFamily: font,
      fontSize: size,
      fontWeight: weight,
      fontStyle: italic ? 'italic' : 'normal',
      color,
      letterSpacing,
      lineHeight,
      whiteSpace: maxWidth ? 'normal' : 'pre',
      maxWidth,
      textAlign: align,
      willChange: 'transform, opacity',
    }}>
      {chars.map((c, i) => {
        const local = clamp((t0 - i * perChar) / charDur, 0, 1);
        const eased = Easing.easeOutCubic(local);
        const op = eased;
        const ty = (1 - eased) * (size * 0.18);
        return (
          <span key={i} style={{
            display: 'inline-block',
            opacity: op,
            transform: `translateY(${ty}px)`,
            whiteSpace: 'pre',
          }}>{c}</span>
        );
      })}
    </div>
  );
}

// A precise hairline rule that draws from one end to the other.
function Rule({ x, y, width, height = 2, color = INK, start = 0, dur = 0.9, vertical = false, fromCenter = false }) {
  const { localTime } = useSprite();
  const p = clamp((localTime - start) / dur, 0, 1);
  const eased = Easing.easeInOutCubic(p);

  const main = vertical ? height : width;
  const cross = vertical ? width : height;
  const len = main * eased;

  let style;
  if (vertical) {
    style = {
      position: 'absolute', left: x, top: y,
      width: cross, height: len,
      background: color,
    };
  } else {
    style = {
      position: 'absolute',
      left: fromCenter ? x + (width - len) / 2 : x,
      top: y,
      width: len, height: cross,
      background: color,
    };
  }
  return <div style={style} />;
}

// A canopus-style star (4-point + diffuse glow). Centered at (cx, cy).
function CanopusStar({ cx, cy, size = 600, intensity = 1, twinkle = 0, color = GOLD_SOFT }) {
  const r = size / 2;
  const armW = size * 0.012;
  const armL = size * 0.5;
  return (
    <div style={{
      position: 'absolute', left: cx - r, top: cy - r,
      width: size, height: size,
      pointerEvents: 'none',
      opacity: intensity,
      transform: `rotate(${twinkle * 4}deg)`,
      willChange: 'transform, opacity',
    }}>
      {/* outer glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at center, ${color}55 0%, ${color}22 18%, transparent 55%)`,
        filter: 'blur(2px)',
      }}/>
      {/* core */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '50%',
        width: size * 0.06, height: size * 0.06,
        marginLeft: -(size * 0.03), marginTop: -(size * 0.03),
        background: color,
        borderRadius: '50%',
        boxShadow: `0 0 ${size * 0.12}px ${size * 0.04}px ${color}`,
      }}/>
      {/* arms */}
      {[0, 45, 90, 135].map((deg, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: '50%', top: '50%',
          width: armL * 2, height: armW,
          marginLeft: -armL, marginTop: -armW / 2,
          background: `linear-gradient(90deg, transparent, ${color} 50%, transparent)`,
          transform: `rotate(${deg}deg)`,
          opacity: i < 2 ? 1 : 0.45,
        }}/>
      ))}
    </div>
  );
}

// A tiny constellation of background stars
function StarField({ count = 60, seed = 1 }) {
  const stars = React.useMemo(() => {
    let s = seed;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    return Array.from({ length: count }, () => ({
      x: rnd() * 100,
      y: rnd() * 100,
      r: 0.5 + rnd() * 1.6,
      o: 0.15 + rnd() * 0.5,
      d: rnd() * 4,
    }));
  }, [count, seed]);
  const { localTime } = useSprite();
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {stars.map((st, i) => {
        const tw = 0.6 + 0.4 * Math.sin((localTime + st.d) * 1.4 + i);
        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${st.x}%`, top: `${st.y}%`,
            width: st.r * 4, height: st.r * 4,
            marginLeft: -st.r * 2, marginTop: -st.r * 2,
            background: GOLD_SOFT,
            borderRadius: '50%',
            opacity: st.o * tw,
            filter: 'blur(0.5px)',
            boxShadow: `0 0 ${st.r * 6}px ${GOLD_SOFT}`,
          }}/>
        );
      })}
    </div>
  );
}

// Section label (small caps, mono, with rule)
function SectionMark({ x, y, num, label, start = 0 }) {
  return (
    <Sprite start={start} end={start + 100} keepMounted>
      <div style={{
        position: 'absolute', left: x, top: y,
        display: 'flex', alignItems: 'center', gap: 32,
        fontFamily: MONO, fontSize: 32, color: MUTE,
        letterSpacing: '0.32em', textTransform: 'uppercase',
        fontWeight: 500,
      }}>
        <Rule x={0} y={16} width={120} height={2} color={INK} start={start + 0.1} dur={0.5} />
        <div style={{ marginLeft: 152, opacity: 0 }}>placeholder</div>
      </div>
    </Sprite>
  );
}

// ─── Scene 1: Star reveal + Suhail wordmark (0–8s) ─────────────────────────

function Scene1_Identity() {
  return (
    <Sprite start={0} end={9}>
      {({ localTime }) => {
        // star fades up, brightens to wordmark moment
        const starOp = clamp(localTime / 1.2, 0, 1);
        const starScale = 0.85 + 0.15 * Easing.easeOutCubic(clamp(localTime / 2.5, 0, 1));
        const starShift = Easing.easeInOutCubic(clamp((localTime - 3.0) / 1.6, 0, 1));
        // star slides up from center to upper third for wordmark reveal
        const starY = 1920 - starShift * 480;

        const wordOp = clamp((localTime - 3.4) / 0.8, 0, 1);
        const ruleOp = clamp((localTime - 4.2) / 0.6, 0, 1);
        const subOp  = clamp((localTime - 4.8) / 0.8, 0, 1);
        const tagOp  = clamp((localTime - 6.0) / 1.0, 0, 1);

        // exit
        const exit = clamp((localTime - 8.2) / 0.6, 0, 1);
        const allOp = 1 - Easing.easeInCubic(exit);

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: allOp }}>
            <div style={{ position: 'absolute', inset: 0, background: INK }} />
            <StarField count={80} seed={3} />

            {/* big star */}
            <div style={{
              position: 'absolute',
              left: 1080, top: starY,
              transform: `translate(-50%, -50%) scale(${starScale})`,
              opacity: starOp,
            }}>
              <CanopusStar cx={0} cy={0} size={1100} intensity={1} twinkle={Math.sin(localTime * 0.6)} />
            </div>

            {/* Wordmark block */}
            <div style={{
              position: 'absolute',
              left: 1080, top: 2120,
              transform: 'translateX(-50%)',
              textAlign: 'center',
              opacity: wordOp,
            }}>
              <div style={{
                fontFamily: SERIF,
                fontSize: 280,
                fontWeight: 300,
                color: CREAM,
                letterSpacing: '0.42em',
                paddingLeft: '0.42em', // optical centering with tracking
                lineHeight: 1,
              }}>
                SUHAIL
              </div>
            </div>

            {/* Hairline rule */}
            <div style={{ position: 'absolute', left: 1080 - 320, top: 2480, opacity: ruleOp }}>
              <div style={{ width: 640, height: 1, background: GOLD_SOFT }} />
            </div>

            {/* Arabic + meaning */}
            <div style={{
              position: 'absolute',
              left: 1080, top: 2540,
              transform: 'translateX(-50%)',
              textAlign: 'center',
              opacity: subOp,
              fontFamily: SERIF,
              fontSize: 130,
              fontWeight: 300,
              color: GOLD_SOFT,
              direction: 'rtl',
              letterSpacing: '0.04em',
            }}>
              سُهَيْل
            </div>

            <div style={{
              position: 'absolute',
              left: 1080, top: 2740,
              transform: 'translateX(-50%)',
              textAlign: 'center',
              opacity: subOp,
              fontFamily: MONO,
              fontSize: 32,
              color: 'rgba(242,237,226,0.55)',
              letterSpacing: '0.42em',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}>
              CANOPUS · α CARINAE
            </div>

            {/* Tagline */}
            <div style={{
              position: 'absolute',
              left: 1080, top: 3120,
              transform: 'translateX(-50%)',
              textAlign: 'center',
              opacity: tagOp,
              fontFamily: SERIF,
              fontSize: 88,
              fontWeight: 300,
              fontStyle: 'italic',
              color: CREAM,
              letterSpacing: '0',
              lineHeight: 1.15,
              maxWidth: 1700,
            }}>
              The southern reference point<br/>by which navigators set their course.
            </div>

            {/* corner mark */}
            <div style={{
              position: 'absolute', left: 100, top: 100,
              fontFamily: MONO, fontSize: 28, color: 'rgba(242,237,226,0.35)',
              letterSpacing: '0.4em', textTransform: 'uppercase',
            }}>
              I · IDENTITY
            </div>
            <div style={{
              position: 'absolute', right: 100, top: 100,
              fontFamily: MONO, fontSize: 28, color: 'rgba(242,237,226,0.35)',
              letterSpacing: '0.4em', textTransform: 'uppercase',
            }}>
              MMXXVI
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Scene 2: Wordmark on cream + brand promise (8–18s) ────────────────────

function Scene2_Promise() {
  return (
    <Sprite start={8.6} end={18}>
      {({ localTime }) => {
        const t = localTime;
        const enterOp = Easing.easeOutCubic(clamp(t / 0.8, 0, 1));
        const exitOp = 1 - Easing.easeInCubic(clamp((t - 8.6) / 0.6, 0, 1));
        const op = enterOp * exitOp;

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op }}>
            <PaperBg tone={CREAM} />

            {/* Section number */}
            <div style={{
              position: 'absolute', left: 160, top: 220,
              fontFamily: MONO, fontSize: 30, color: MUTE,
              letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
            }}>
              02 · ESSENCE
            </div>
            <div style={{ position: 'absolute', right: 160, top: 220, fontFamily: MONO, fontSize: 30, color: MUTE, letterSpacing: '0.4em' }}>
              BAGHDAD
            </div>

            {/* Star mark, smaller, top */}
            <div style={{ position: 'absolute', left: 1080, top: 600, transform: 'translateX(-50%)' }}>
              <CanopusStar cx={0} cy={0} size={320} intensity={Easing.easeOutCubic(clamp(t / 1.0, 0, 1))} color={GOLD} />
            </div>

            {/* Big editorial pull-quote */}
            <div style={{
              position: 'absolute', left: 160, top: 1200,
              width: 2160 - 320,
            }}>
              <RevealLine
                text="A fixed point"
                x={0} y={0}
                size={300}
                weight={300}
                font={SERIF}
                italic
                color={INK}
                start={0.6}
                perChar={0.04}
              />
              <RevealLine
                text="in changing"
                x={0} y={340}
                size={300}
                weight={300}
                font={SERIF}
                italic
                color={INK}
                start={1.4}
                perChar={0.04}
              />
              <RevealLine
                text="conditions."
                x={0} y={680}
                size={300}
                weight={300}
                font={SERIF}
                italic
                color={GOLD}
                start={2.2}
                perChar={0.04}
              />
            </div>

            {/* Rule + caption */}
            <Rule x={160} y={2400} width={400} height={2} color={INK} start={4.2} dur={0.7} />
            <div style={{
              position: 'absolute', left: 160, top: 2460,
              fontFamily: MONO, fontSize: 30, color: MUTE,
              letterSpacing: '0.32em', textTransform: 'uppercase', fontWeight: 500,
              opacity: clamp((t - 4.6) / 0.6, 0, 1),
            }}>
              BRAND PROMISE
            </div>

            {/* Body explanation */}
            <div style={{
              position: 'absolute', left: 160, top: 2680,
              width: 1840,
              fontFamily: SERIF, fontSize: 88, fontWeight: 400,
              color: INK, lineHeight: 1.28, letterSpacing: '0',
              opacity: clamp((t - 5.4) / 0.9, 0, 1),
              textWrap: 'pretty',
            }}>
              A senior advisory firm of orientation — providing the judgement, depth, and discretion required to move with confidence through complex terrain.
            </div>

            {/* page no */}
            <div style={{
              position: 'absolute', left: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE,
              letterSpacing: '0.4em',
            }}>
              02 / 06
            </div>
            <div style={{
              position: 'absolute', right: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE,
              letterSpacing: '0.4em',
            }}>
              PRIVATE & CONFIDENTIAL
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Scene 3: Five practices (18–32s) ──────────────────────────────────────

const PRACTICES = [
  { num: 'I',   k: 'STRATEGY',       n: 'Strategic Consulting',          d: 'Market entry, organisational design, transformation, policy.' },
  { num: 'II',  k: 'RESEARCH',       n: 'Market & Policy Research',      d: 'Primary and secondary research that holds up to scrutiny.' },
  { num: 'III', k: 'COMMUNICATIONS', n: 'Public Relations',              d: 'Stakeholder mapping, message architecture, crisis counsel.' },
  { num: 'IV',  k: 'EVENTS',         n: 'Event Management',              d: 'Conferences, summits, briefings, signing ceremonies.' },
  { num: 'V',   k: 'PROTOCOL',       n: 'Protocol Services',             d: 'VIP engagements, delegations, ministerial visits.' },
];

function Scene3_Practices() {
  return (
    <Sprite start={17.6} end={33}>
      {({ localTime }) => {
        const t = localTime;
        const enter = Easing.easeOutCubic(clamp(t / 0.7, 0, 1));
        const exit = 1 - Easing.easeInCubic(clamp((t - 14.6) / 0.6, 0, 1));
        const op = enter * exit;

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op }}>
            <PaperBg tone={PAPER} />

            {/* Header */}
            <div style={{
              position: 'absolute', left: 160, top: 220,
              fontFamily: MONO, fontSize: 30, color: MUTE,
              letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
            }}>
              03 · PRACTICES
            </div>
            <div style={{ position: 'absolute', right: 160, top: 220, fontFamily: MONO, fontSize: 30, color: MUTE, letterSpacing: '0.4em' }}>
              FIVE · ONE STANDARD
            </div>

            {/* Title — appears at 0.4s, holds */}
            <div style={{
              position: 'absolute', left: 160, top: 380,
              fontFamily: SERIF, fontSize: 220, fontWeight: 300,
              color: INK, letterSpacing: '-0.01em', lineHeight: 1.0,
              opacity: clamp((t - 0.3) / 0.8, 0, 1),
            }}>
              Five practices,
            </div>
            <div style={{
              position: 'absolute', left: 160, top: 620,
              fontFamily: SERIF, fontSize: 220, fontWeight: 300, fontStyle: 'italic',
              color: GOLD, letterSpacing: '-0.01em', lineHeight: 1.0,
              opacity: clamp((t - 0.7) / 0.8, 0, 1),
            }}>
              one standard.
            </div>

            {/* Top divider */}
            <Rule x={160} y={1060} width={1840} height={2} color={INK} start={1.2} dur={1.0} />

            {/* The five rows. Each enters in sequence. */}
            {PRACTICES.map((p, i) => {
              const rowStart = 1.6 + i * 1.6;
              const rowOp = clamp((t - rowStart) / 0.6, 0, 1);
              const rowEase = Easing.easeOutCubic(rowOp);
              const ruleP = clamp((t - rowStart - 0.3) / 0.7, 0, 1);
              const top = 1140 + i * 380;

              // Active highlight: gold during the row's "moment"
              const isActive = t >= rowStart && t < rowStart + 1.6;
              const goldP = isActive
                ? Math.sin(((t - rowStart) / 1.6) * Math.PI)
                : 0;

              return (
                <div key={i}>
                  {/* Number */}
                  <div style={{
                    position: 'absolute', left: 160, top: top,
                    fontFamily: SERIF, fontStyle: 'italic', fontSize: 110,
                    fontWeight: 300,
                    color: isActive ? GOLD : MUTE,
                    width: 240,
                    opacity: rowEase,
                    transform: `translateY(${(1 - rowEase) * 40}px)`,
                    transition: 'color 0.4s',
                  }}>
                    {p.num.toLowerCase()}
                  </div>

                  {/* Practice name */}
                  <div style={{
                    position: 'absolute', left: 460, top: top - 8,
                    fontFamily: SERIF, fontSize: 130, fontWeight: 300,
                    color: INK, letterSpacing: '-0.005em',
                    opacity: rowEase,
                    transform: `translateY(${(1 - rowEase) * 40}px)`,
                  }}>
                    {p.n}
                  </div>

                  {/* Tag */}
                  <div style={{
                    position: 'absolute', left: 460, top: top + 150,
                    fontFamily: MONO, fontSize: 28, color: isActive ? GOLD : MUTE,
                    letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
                    opacity: rowEase,
                  }}>
                    {p.k}
                  </div>

                  {/* Description */}
                  <div style={{
                    position: 'absolute', left: 460, top: top + 215,
                    width: 1500,
                    fontFamily: SERIF, fontSize: 60, fontStyle: 'italic',
                    fontWeight: 400, color: 'rgba(14,18,22,0.72)',
                    lineHeight: 1.2,
                    opacity: rowEase * 0.95,
                  }}>
                    {p.d}
                  </div>

                  {/* divider under row */}
                  <div style={{
                    position: 'absolute', left: 160, top: top + 350,
                    width: 1840 * ruleP, height: 1, background: RULE_LIGHT,
                  }}/>

                  {/* Active indicator: small canopus on the right */}
                  <div style={{
                    position: 'absolute', right: 200, top: top + 50,
                    opacity: goldP,
                  }}>
                    <CanopusStar cx={0} cy={0} size={140} color={GOLD} />
                  </div>
                </div>
              );
            })}

            {/* footer */}
            <div style={{
              position: 'absolute', left: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE, letterSpacing: '0.4em',
            }}>
              03 / 06
            </div>
            <div style={{
              position: 'absolute', right: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE, letterSpacing: '0.4em',
            }}>
              PARTNER · LED
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Scene 4: Method — quality enforced by protocol (32–40s) ────────────────

const METHOD = [
  { k: 'I',   t: 'Written scoping',        d: 'No engagement begins without an agreed scope.' },
  { k: 'II',  t: 'Partner-led delivery',   d: 'The proposing partner remains accountable through close-out.' },
  { k: 'III', t: 'Independent review',     d: 'Every deliverable is reviewed by a partner who did not draft it.' },
  { k: 'IV',  t: 'Full sourcing',          d: 'Every claim is sourced. Every recommendation traceable to evidence.' },
];

function Scene4_Method() {
  return (
    <Sprite start={32.6} end={42}>
      {({ localTime }) => {
        const t = localTime;
        const enter = Easing.easeOutCubic(clamp(t / 0.7, 0, 1));
        const exit = 1 - Easing.easeInCubic(clamp((t - 8.6) / 0.6, 0, 1));
        const op = enter * exit;

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op, background: INK }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: PAPER_GRAIN, backgroundSize: '400px 400px', mixBlendMode: 'screen', opacity: 0.18 }} />
            <StarField count={40} seed={9} />

            {/* Header */}
            <div style={{
              position: 'absolute', left: 160, top: 220,
              fontFamily: MONO, fontSize: 30, color: 'rgba(242,237,226,0.5)',
              letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
            }}>
              04 · METHOD
            </div>

            {/* Big quote */}
            <div style={{
              position: 'absolute', left: 160, top: 480,
              width: 1840,
            }}>
              <RevealLine
                text="Quality is enforced"
                x={0} y={0}
                size={170}
                font={SERIF}
                weight={300}
                color={CREAM}
                start={0.4}
                perChar={0.025}
              />
              <RevealLine
                text="by"
                x={0} y={210}
                size={170}
                font={SERIF}
                weight={300}
                color={CREAM}
                start={1.0}
                perChar={0.025}
              />
              <RevealLine
                text="protocol,"
                x={170} y={210}
                size={170}
                font={SERIF}
                weight={300}
                italic
                color={GOLD_SOFT}
                start={1.2}
                perChar={0.04}
              />
              <RevealLine
                text="not by hope."
                x={0} y={420}
                size={170}
                font={SERIF}
                weight={300}
                italic
                color={CREAM}
                start={1.7}
                perChar={0.04}
              />
            </div>

            {/* 2x2 grid */}
            <div style={{
              position: 'absolute', left: 160, top: 1480,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '120px 100px',
              width: 1840,
            }}>
              {METHOD.map((m, i) => {
                const ms = 3.0 + i * 0.5;
                const o = clamp((t - ms) / 0.7, 0, 1);
                const eased = Easing.easeOutCubic(o);
                return (
                  <div key={i} style={{
                    opacity: eased,
                    transform: `translateY(${(1 - eased) * 40}px)`,
                  }}>
                    <div style={{
                      fontFamily: MONO, fontSize: 28, color: GOLD_SOFT,
                      letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
                      marginBottom: 32,
                    }}>
                      {m.k}
                    </div>
                    <div style={{
                      width: 80, height: 1, background: GOLD_SOFT, marginBottom: 32,
                    }} />
                    <div style={{
                      fontFamily: SERIF, fontSize: 100, fontWeight: 300,
                      color: CREAM, letterSpacing: '-0.005em',
                      marginBottom: 32, lineHeight: 1.05,
                    }}>
                      {m.t}
                    </div>
                    <div style={{
                      fontFamily: SERIF, fontSize: 50, fontStyle: 'italic',
                      color: 'rgba(242,237,226,0.7)',
                      lineHeight: 1.3, fontWeight: 400,
                    }}>
                      {m.d}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{
              position: 'absolute', left: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: 'rgba(242,237,226,0.45)', letterSpacing: '0.4em',
            }}>
              04 / 06
            </div>
            <div style={{
              position: 'absolute', right: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: 'rgba(242,237,226,0.45)', letterSpacing: '0.4em',
            }}>
              METHODOLOGICAL DISCIPLINE
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Scene 5: Sectors — bibliography list (42–48s) ──────────────────────────

const SECTORS = [
  'Real Estate',
  'Banking & Finance',
  'Telecommunications',
  'Construction & Infrastructure',
  'Power & Utilities',
  'Fast-Moving Consumer Goods',
  'Automotive',
  'Pharmaceuticals & Health',
  'UN, INGOs & Donors',
  'Embassies & Bilateral Missions',
];

function Scene5_Sectors() {
  return (
    <Sprite start={41.6} end={50}>
      {({ localTime }) => {
        const t = localTime;
        const enter = Easing.easeOutCubic(clamp(t / 0.7, 0, 1));
        const exit = 1 - Easing.easeInCubic(clamp((t - 7.4) / 0.7, 0, 1));
        const op = enter * exit;

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: op }}>
            <PaperBg tone={CREAM} />

            <div style={{
              position: 'absolute', left: 160, top: 220,
              fontFamily: MONO, fontSize: 30, color: MUTE,
              letterSpacing: '0.42em', textTransform: 'uppercase', fontWeight: 500,
            }}>
              05 · WHERE WE WORK
            </div>
            <div style={{ position: 'absolute', right: 160, top: 220, fontFamily: MONO, fontSize: 30, color: MUTE, letterSpacing: '0.4em' }}>
              IRAQ · REGION
            </div>

            {/* Title */}
            <div style={{
              position: 'absolute', left: 160, top: 420,
              fontFamily: SERIF, fontSize: 240, fontWeight: 300,
              color: INK, lineHeight: 1.0,
              opacity: clamp((t - 0.2) / 0.7, 0, 1),
            }}>
              Sectors
            </div>
            <div style={{
              position: 'absolute', left: 160, top: 660,
              fontFamily: SERIF, fontSize: 240, fontWeight: 300, fontStyle: 'italic',
              color: GOLD, lineHeight: 1.0,
              opacity: clamp((t - 0.5) / 0.7, 0, 1),
            }}>
              of practice.
            </div>

            <Rule x={160} y={1100} width={1840} height={2} color={INK} start={1.0} dur={1.0} />

            {/* The list — two columns */}
            <div style={{
              position: 'absolute', left: 160, top: 1240,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              columnGap: 120,
              rowGap: 60,
              width: 1840,
            }}>
              {SECTORS.map((s, i) => {
                const ms = 1.4 + i * 0.18;
                const o = clamp((t - ms) / 0.5, 0, 1);
                const eased = Easing.easeOutCubic(o);
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'baseline', gap: 24,
                    opacity: eased,
                    transform: `translateX(${(1 - eased) * -30}px)`,
                  }}>
                    <span style={{
                      fontFamily: MONO, fontSize: 26, color: GOLD,
                      letterSpacing: '0.2em',
                      width: 70,
                      flexShrink: 0,
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{
                      fontFamily: SERIF, fontSize: 78, fontWeight: 400,
                      color: INK, letterSpacing: '-0.005em', lineHeight: 1.1,
                    }}>
                      {s}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{
              position: 'absolute', left: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE, letterSpacing: '0.4em',
            }}>
              05 / 06
            </div>
            <div style={{
              position: 'absolute', right: 160, bottom: 160,
              fontFamily: MONO, fontSize: 28, color: MUTE, letterSpacing: '0.4em',
            }}>
              CASE · BY · CASE
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Scene 6: Closing — wordmark, tagline, address (48–55s) ─────────────────

function Scene6_Close() {
  return (
    <Sprite start={49} end={58}>
      {({ localTime }) => {
        const t = localTime;
        const enterOp = Easing.easeOutCubic(clamp(t / 0.9, 0, 1));

        // star fades up slowly through the scene
        const starOp = Easing.easeOutCubic(clamp(t / 1.6, 0, 1));
        const starScale = 0.95 + 0.06 * Easing.easeInOutCubic(clamp((t - 1) / 6, 0, 1));

        return (
          <div style={{ position: 'absolute', inset: 0, opacity: enterOp }}>
            <div style={{ position: 'absolute', inset: 0, background: INK }} />
            <StarField count={120} seed={11} />

            {/* center star */}
            <div style={{
              position: 'absolute',
              left: 1080, top: 1300,
              transform: `translate(-50%, -50%) scale(${starScale})`,
              opacity: starOp,
            }}>
              <CanopusStar cx={0} cy={0} size={760} intensity={1} twinkle={Math.sin(t * 0.4)} color={GOLD_SOFT} />
            </div>

            {/* Wordmark */}
            <div style={{
              position: 'absolute', left: 1080, top: 1980,
              transform: 'translateX(-50%)',
              textAlign: 'center',
              opacity: clamp((t - 0.6) / 0.9, 0, 1),
              fontFamily: SERIF, fontSize: 220, fontWeight: 300,
              color: CREAM, letterSpacing: '0.42em', paddingLeft: '0.42em', lineHeight: 1,
            }}>
              SUHAIL
            </div>

            {/* hairline */}
            <div style={{
              position: 'absolute', left: 1080 - 200, top: 2270,
              width: 400 * Easing.easeInOutCubic(clamp((t - 1.4) / 0.9, 0, 1)),
              height: 1, background: GOLD_SOFT,
            }} />

            {/* Arabic */}
            <div style={{
              position: 'absolute', left: 1080, top: 2330,
              transform: 'translateX(-50%)', textAlign: 'center',
              opacity: clamp((t - 1.6) / 0.8, 0, 1),
              fontFamily: SERIF, fontSize: 100, fontWeight: 300,
              color: GOLD_SOFT, direction: 'rtl', letterSpacing: '0.04em',
            }}>
              سُهَيْل
            </div>

            {/* Tagline */}
            <div style={{
              position: 'absolute', left: 1080, top: 2600,
              transform: 'translateX(-50%)', textAlign: 'center',
              opacity: clamp((t - 2.4) / 1.0, 0, 1),
              fontFamily: SERIF, fontSize: 110, fontWeight: 300, fontStyle: 'italic',
              color: CREAM, lineHeight: 1.2, maxWidth: 1700,
            }}>
              A fixed point<br/>in changing conditions.
            </div>

            {/* Bottom block */}
            <div style={{
              position: 'absolute', left: 1080, top: 3220,
              transform: 'translateX(-50%)', textAlign: 'center',
              opacity: clamp((t - 3.6) / 1.0, 0, 1),
            }}>
              <div style={{
                fontFamily: MONO, fontSize: 32,
                color: 'rgba(242,237,226,0.65)',
                letterSpacing: '0.42em', textTransform: 'uppercase',
                marginBottom: 36, fontWeight: 500,
              }}>
                BAGHDAD · IRAQ
              </div>
              <div style={{
                width: 100, height: 1, background: 'rgba(242,237,226,0.35)',
                margin: '0 auto 36px',
              }} />
              <div style={{
                fontFamily: MONO, fontSize: 28,
                color: 'rgba(242,237,226,0.5)',
                letterSpacing: '0.42em',
                marginBottom: 20, fontWeight: 500,
              }}>
                MMXXVI · FIRST EDITION
              </div>
              <div style={{
                fontFamily: MONO, fontSize: 26,
                color: 'rgba(242,237,226,0.4)',
                letterSpacing: '0.32em',
              }}>
                OFFICE@SUHAIL.IQ
              </div>
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ─── Master film ────────────────────────────────────────────────────────────

function SuhailFilm() {
  return (
    <React.Fragment>
      <Scene1_Identity />
      <Scene2_Promise />
      <Scene3_Practices />
      <Scene4_Method />
      <Scene5_Sectors />
      <Scene6_Close />
    </React.Fragment>
  );
}

Object.assign(window, {
  SuhailFilm,
  INK, CREAM, PAPER, GOLD, GOLD_SOFT, RULE, MUTE,
  SERIF, SANS, MONO,
});
