// Scene 7 — Sign-off. Tagline, wordmark, Baghdad MMXXVI.
// 44.5 → 52.0s

function SceneSignoff() {
  const { localTime } = useSprite();
  const t = localTime;

  // Carry through the dark — no transition jolt from scene 6
  const starProgress = interpolate([0, 1.0], [0, 1], Easing.easeOutQuart)(t);
  const starGlow = 0.7 + 0.3 * Math.sin(t * 1.2);
  const ruleW = interpolate([1.5, 2.3], [0, 1], Easing.easeOutQuart)(t);
  const wordmarkOp = interpolate([1.8, 2.6], [0, 1], Easing.easeOutCubic)(t);
  const taglineOp = interpolate([2.6, 3.4], [0, 1], Easing.easeOutCubic)(t);
  const arabicOp = interpolate([3.2, 4.0], [0, 1], Easing.easeOutCubic)(t);
  const footerOp = interpolate([3.8, 4.6], [0, 1], Easing.easeOutCubic)(t);

  // Subtle final fade so a loop feels graceful
  const overallOp = interpolate([0, 0.4, 6.6, 7.5], [0, 1, 1, 0])(t);

  return (
    <div style={{ position: 'absolute', inset: 0, background: Suhail.ink, opacity: overallOp }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 35%, #1A2A40 0%, #0B1828 50%, #03070E 100%)',
      }} />
      <Starfield count={120} seed={9} opacity={0.85} />

      {/* Canopus high in the composition */}
      <CanopusStar
        x={CANVAS_W / 2}
        y={CANVAS_H * 0.26}
        size={520}
        progress={starProgress}
        glow={starGlow}
      />

      {/* Rule */}
      <div style={{
        position: 'absolute',
        left: '50%', top: CANVAS_H * 0.42,
        transform: `translateX(-50%) scaleX(${ruleW})`,
        transformOrigin: 'center',
        width: 480, height: 1,
        background: Suhail.gold,
      }} />

      {/* Wordmark */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.46,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 320,
        fontWeight: 300,
        color: '#F4ECDB',
        letterSpacing: '0.04em',
        opacity: wordmarkOp,
        lineHeight: 1,
      }}>
        Suhail
      </div>

      {/* Arabic */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: CANVAS_H * 0.58,
        textAlign: 'center',
        fontFamily: Type.arabic,
        fontSize: 130,
        color: Suhail.goldSoft,
        opacity: arabicOp,
        direction: 'rtl',
        lineHeight: 1.2,
      }}>
        سُهَيْل
      </div>

      {/* Tagline */}
      <div style={{
        position: 'absolute',
        left: 180, right: 180, top: CANVAS_H * 0.68,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 90,
        fontStyle: 'italic',
        color: '#F2EDE3',
        fontWeight: 300,
        letterSpacing: '0.005em',
        lineHeight: 1.2,
        opacity: taglineOp,
      }}>
        A fixed point in changing conditions.
      </div>

      {/* Footer ledger */}
      <div style={{
        position: 'absolute',
        left: 180, right: 180, bottom: CANVAS_H * 0.10,
        opacity: footerOp,
      }}>
        <div style={{
          width: '100%', height: 1,
          background: Suhail.ruleNightSoft,
          marginBottom: 50,
        }} />
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          fontFamily: Type.sans,
          fontSize: 32,
          letterSpacing: '0.42em',
          color: 'rgba(244,236,219,0.7)',
          textTransform: 'uppercase',
          fontWeight: 500,
        }}>
          <span>Baghdad · Iraq</span>
          <span style={{ fontFamily: Type.mono, letterSpacing: '0.2em' }}>M M X X V I</span>
        </div>
        <div style={{
          marginTop: 36,
          textAlign: 'center',
          fontFamily: Type.mono,
          fontSize: 22,
          letterSpacing: '0.28em',
          color: 'rgba(244,236,219,0.4)',
          textTransform: 'uppercase',
        }}>
          office@suhail.iq · suhail.iq
        </div>
      </div>
    </div>
  );
}

window.SceneSignoff = SceneSignoff;
