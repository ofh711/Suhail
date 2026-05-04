// Scene 2 — Wordmark crystallizes from the star. Latin + Arabic + Kurdish marks.
// 6.5 → 12.5s

function SceneWordmark() {
  const { localTime } = useSprite();
  const t = localTime;

  // Sky deepens, star descends to become the dot of the wordmark composition
  const starProgress = animate({ from: 1, to: 0.35, start: 0, end: 1.2, ease: Easing.easeInOutCubic })(t);
  const starY = interpolate([0, 1.2], [CANVAS_H * 0.42, CANVAS_H * 0.30], Easing.easeInOutCubic)(t);
  const starGlow = interpolate([0, 0.8, 4.5, 5.8], [1, 0.5, 0.5, 0])(t);

  const ruleProgress = interpolate([0.8, 1.6], [0, 1], Easing.easeOutQuart)(t);
  const wordmarkOp = interpolate([1.0, 1.8, 5.5, 6.0], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
  const arabicOp = interpolate([2.0, 2.8, 5.5, 6.0], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
  const kurdishOp = interpolate([2.4, 3.2, 5.5, 6.0], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
  const subOp = interpolate([3.4, 4.2, 5.5, 6.0], [0, 1, 1, 0], Easing.easeInOutCubic)(t);

  // Subtle letterspacing tighten on entry
  const lsLatin = interpolate([1.0, 2.2], [0.9, 0.42], Easing.easeOutQuart)(t);

  return (
    <div style={{ position: 'absolute', inset: 0, background: Suhail.navyDeep }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 30%, #182740 0%, #0B1828 40%, #050B14 100%)`,
      }} />
      <Starfield count={100} seed={3} opacity={0.75} />

      {/* Star anchor for the composition */}
      <CanopusStar x={CANVAS_W / 2} y={starY} size={420} progress={starProgress} glow={starGlow} />

      {/* Hairline above wordmark */}
      <div style={{
        position: 'absolute',
        left: '50%', top: CANVAS_H * 0.46,
        transform: `translateX(-50%) scaleX(${ruleProgress})`,
        transformOrigin: 'center',
        width: 720, height: 1,
        background: Suhail.goldSoft,
        opacity: 0.7,
      }} />

      {/* SUHAIL — wide-set capital wordmark */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.50,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 380,
        fontWeight: 300,
        color: '#F4ECDB',
        letterSpacing: `${lsLatin * 0.1}em`,
        opacity: wordmarkOp,
        lineHeight: 1,
      }}>
        Suhail
      </div>

      {/* Arabic */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.66,
        textAlign: 'center',
        fontFamily: Type.arabic,
        fontSize: 220,
        color: Suhail.goldSoft,
        opacity: arabicOp,
        direction: 'rtl',
        lineHeight: 1.2,
      }}>
        سُهَيْل
      </div>

      {/* Kurdish transliteration small caps */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.76,
        textAlign: 'center',
        fontFamily: Type.sans,
        fontSize: 50,
        letterSpacing: '0.5em',
        color: 'rgba(244,236,219,0.6)',
        opacity: kurdishOp,
        textTransform: 'uppercase',
        fontWeight: 400,
      }}>
        S U H E Y L
      </div>

      {/* Subline — astronomical / etymology */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.83,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 56,
        fontStyle: 'italic',
        color: 'rgba(244,236,219,0.55)',
        opacity: subOp,
        fontWeight: 300,
        letterSpacing: '0.02em',
      }}>
        the southern star, by which we navigate.
      </div>

      {/* Bottom-left technical mark */}
      <div style={{
        position: 'absolute',
        left: 160, bottom: 200,
        fontFamily: Type.mono,
        fontSize: 22,
        letterSpacing: '0.18em',
        color: 'rgba(244,236,219,0.4)',
        opacity: subOp,
        textTransform: 'uppercase',
      }}>
        Senior advisory<br/>
        Baghdad · Iraq
      </div>
      <div style={{
        position: 'absolute',
        right: 160, bottom: 200,
        fontFamily: Type.mono,
        fontSize: 22,
        letterSpacing: '0.18em',
        color: 'rgba(244,236,219,0.4)',
        opacity: subOp,
        textTransform: 'uppercase',
        textAlign: 'right',
      }}>
        First edition<br/>
        MMXXVI
      </div>
    </div>
  );
}

window.SceneWordmark = SceneWordmark;
