// Scene primitives: Canopus star, hairline, frame chrome, masked reveals.

// ── Canopus: a single star drawn as a four-point gleam + center disc + halo.
// `progress` 0→1 grows the gleam; `glow` 0→1 fades the halo.
function CanopusStar({ x, y, size = 220, progress = 1, glow = 1, color = Suhail.gold }) {
  const arm = size * 0.5 * progress;
  const cross = size * 0.10 * progress;
  const disc = size * 0.04;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0 }}>
      {/* halo */}
      <div style={{
        position: 'absolute',
        left: -size * 1.2, top: -size * 1.2,
        width: size * 2.4, height: size * 2.4,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}55 0%, ${color}18 28%, transparent 60%)`,
        opacity: glow * 0.9,
        filter: 'blur(8px)',
        willChange: 'opacity',
      }} />
      {/* vertical gleam */}
      <div style={{
        position: 'absolute',
        left: -1, top: -arm,
        width: 2, height: arm * 2,
        background: `linear-gradient(to bottom, transparent 0%, ${color} 45%, ${color} 55%, transparent 100%)`,
        opacity: progress,
      }} />
      {/* horizontal gleam */}
      <div style={{
        position: 'absolute',
        left: -arm, top: -1,
        width: arm * 2, height: 2,
        background: `linear-gradient(to right, transparent 0%, ${color} 45%, ${color} 55%, transparent 100%)`,
        opacity: progress,
      }} />
      {/* diagonal soft cross */}
      <div style={{
        position: 'absolute',
        left: -cross, top: -cross,
        width: cross * 2, height: cross * 2,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity: progress * 0.8,
      }} />
      {/* center disc */}
      <div style={{
        position: 'absolute',
        left: -disc, top: -disc,
        width: disc * 2, height: disc * 2,
        borderRadius: '50%',
        background: '#FFFBE8',
        boxShadow: `0 0 ${size * 0.2}px ${size * 0.05}px ${color}`,
        opacity: Math.min(1, progress * 1.6),
      }} />
    </div>
  );
}

// Hairline — a precise thin rule that draws in horizontally.
function Hairline({ x, y, width, progress = 1, color = Suhail.rule, thickness = 2, vertical = false }) {
  const len = width * progress;
  return (
    <div style={{
      position: 'absolute',
      left: x, top: y,
      width: vertical ? thickness : len,
      height: vertical ? len : thickness,
      background: color,
      transformOrigin: 'left center',
    }} />
  );
}

// FrameChrome — corner ticks + page numerals + small caps caption — used
// throughout to evoke the company profile's editorial layout.
function FrameChrome({ section, sectionTitle, page, total, color = Suhail.ink, opacity = 1 }) {
  const margin = 96;
  const tickLen = 60;
  const tickW = 2;
  const labelStyle = {
    fontFamily: Type.sans,
    fontSize: 28,
    letterSpacing: '0.32em',
    fontWeight: 500,
    color,
    opacity: 0.7,
    textTransform: 'uppercase',
  };
  return (
    <div style={{ position: 'absolute', inset: 0, opacity, pointerEvents: 'none' }}>
      {/* corner ticks */}
      {[
        { x: margin, y: margin, h: 'left',  v: 'top' },
        { x: CANVAS_W - margin, y: margin, h: 'right', v: 'top' },
        { x: margin, y: CANVAS_H - margin, h: 'left',  v: 'bottom' },
        { x: CANVAS_W - margin, y: CANVAS_H - margin, h: 'right', v: 'bottom' },
      ].map((t, i) => (
        <React.Fragment key={i}>
          <div style={{
            position: 'absolute',
            left: t.h === 'left' ? t.x : t.x - tickLen,
            top: t.y - tickW / 2,
            width: tickLen, height: tickW,
            background: color, opacity: 0.55,
          }} />
          <div style={{
            position: 'absolute',
            left: t.x - tickW / 2,
            top: t.v === 'top' ? t.y : t.y - tickLen,
            width: tickW, height: tickLen,
            background: color, opacity: 0.55,
          }} />
        </React.Fragment>
      ))}
      {/* top-left section badge */}
      {section && (
        <div style={{ position: 'absolute', left: margin + 30, top: margin - 56, ...labelStyle }}>
          {section} · {sectionTitle}
        </div>
      )}
      {/* top-right wordmark */}
      <div style={{
        position: 'absolute', right: margin + 30, top: margin - 56,
        ...labelStyle, letterSpacing: '0.5em',
      }}>
        S U H A I L
      </div>
      {/* bottom-left confidential */}
      <div style={{
        position: 'absolute', left: margin + 30, bottom: margin - 56,
        ...labelStyle, fontSize: 22, opacity: 0.55,
      }}>
        Private &amp; Confidential
      </div>
      {/* bottom-right page */}
      {page && (
        <div style={{
          position: 'absolute', right: margin + 30, bottom: margin - 56,
          ...labelStyle, fontFamily: Type.mono, fontSize: 26, letterSpacing: '0.2em',
        }}>
          {String(page).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      )}
    </div>
  );
}

// SplitText — animates text in word-by-word with a clean upward reveal.
// Use with useSprite() for staggered entry per word.
function SplitText({
  children, text: textProp, x, y, font = Type.serif, size = 96, color = Suhail.ink,
  weight = 400, lineHeight = 1.05, letterSpacing = '-0.02em',
  width, align = 'left', italic = false, stagger = 0.06, entryStart = 0,
  entryDur = 0.7, exitStart = null, exitDur = 0.4,
}) {
  const { localTime } = useSprite();
  // Resolve text from `text` prop OR children. Robustly walk children to a string.
  let text = textProp;
  if (text == null) {
    const flatten = (c) => {
      if (c == null || c === false || c === true) return '';
      if (typeof c === 'string' || typeof c === 'number') return String(c);
      if (Array.isArray(c)) return c.map(flatten).join('');
      if (c && typeof c === 'object' && c.props && c.props.children) return flatten(c.props.children);
      return '';
    };
    text = flatten(children);
  }
  text = String(text || '').trim();
  // Animate per-word stagger via OPACITY only on inline spans — no inline-block boxes,
  // so word spacing is just normal text flow. We keep a parent transform for translateY,
  // averaged across the run.
  const tokens = text.split(/(\s+)/); // keep whitespace tokens
  // Compute timing per word index (whitespace tokens skipped)
  let wordIdx = 0;
  const totalWords = tokens.filter(t => !/^\s+$/.test(t) && t.length > 0).length;
  // Average translateY across all words for the parent block
  let avgTy = 0, avgOpacity = 1;
  {
    let count = 0, totalTy = 0, totalOp = 0;
    for (let i = 0; i < totalWords; i++) {
      const delay = entryStart + i * stagger;
      const tEntry = clamp((localTime - delay) / entryDur, 0, 1);
      const eased = Easing.easeOutQuart(tEntry);
      let op = eased;
      let ty = (1 - eased) * 40;
      if (exitStart != null && localTime > exitStart) {
        const tx = clamp((localTime - exitStart) / exitDur, 0, 1);
        const ex = Easing.easeInCubic(tx);
        op = Math.min(op, 1 - ex);
        ty = ty - ex * 20;
      }
      totalTy += ty; totalOp += op; count++;
    }
    avgTy = count > 0 ? totalTy / count : 0;
    avgOpacity = count > 0 ? totalOp / count : 1;
  }
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width,
      fontFamily: font, fontSize: size, fontWeight: weight, color,
      lineHeight, letterSpacing, textAlign: align,
      fontStyle: italic ? 'italic' : 'normal',
      transform: `translateY(${avgTy}px)`,
      willChange: 'transform, opacity',
    }}>
      {tokens.map((tok, i) => {
        // Whitespace tokens render as plain text — preserves natural word spacing
        if (/^\s+$/.test(tok) || tok.length === 0) return tok;
        const w = tok;
        const idx = wordIdx++;
        const delay = entryStart + idx * stagger;
        const tEntry = clamp((localTime - delay) / entryDur, 0, 1);
        const eased = Easing.easeOutQuart(tEntry);
        let opacity = eased;
        if (exitStart != null && localTime > exitStart) {
          const tx = clamp((localTime - exitStart) / exitDur, 0, 1);
          const ex = Easing.easeInCubic(tx);
          opacity = Math.min(opacity, 1 - ex);
        }
        return (
          <span key={i} style={{
            opacity,
            willChange: 'opacity',
          }}>
            {w}
          </span>
        );
      })}
    </div>
  );
}

// Grain overlay — paper texture for that printed-document feel.
function Grain({ opacity = 0.06, mode = 'paper' }) {
  // Two-layer SVG noise via filter
  const seed = mode === 'paper' ? 7 : 13;
  return (
    <div style={{
      position: 'absolute', inset: 0,
      opacity, pointerEvents: 'none', mixBlendMode: 'multiply',
      background: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${seed}'/><feColorMatrix values='0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
    }} />
  );
}

// Starfield — for night-sky scenes. Deterministic placement.
function Starfield({ count = 60, seed = 1, opacity = 1 }) {
  const stars = React.useMemo(() => {
    const arr = [];
    let s = seed;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = 0; i < count; i++) {
      arr.push({
        x: rand() * CANVAS_W,
        y: rand() * CANVAS_H,
        r: 0.6 + rand() * 2.4,
        a: 0.25 + rand() * 0.7,
        twinkle: rand(),
      });
    }
    return arr;
  }, [count, seed]);
  const t = useTime();
  return (
    <div style={{ position: 'absolute', inset: 0, opacity }}>
      {stars.map((s, i) => {
        const tw = 0.7 + 0.3 * Math.sin(t * 1.3 + s.twinkle * 12);
        return (
          <div key={i} style={{
            position: 'absolute',
            left: s.x - s.r, top: s.y - s.r,
            width: s.r * 2, height: s.r * 2,
            borderRadius: '50%',
            background: '#FFF6E0',
            opacity: s.a * tw,
            boxShadow: s.r > 1.6 ? `0 0 ${s.r * 4}px ${s.r}px rgba(255,246,224,0.6)` : 'none',
          }} />
        );
      })}
    </div>
  );
}

Object.assign(window, {
  CanopusStar, Hairline, FrameChrome, SplitText, Grain, Starfield,
});
