// Scene 1 — Night sky, the star Canopus emerging and locking in.
// 0 → 6.5s

function SceneOpening() {
  const { localTime } = useSprite();
  const t = localTime;

  // Star center — pulled to top half so wordmark can sit beneath in next scene
  const starX = CANVAS_W / 2;
  const starY = CANVAS_H * 0.42;

  // Stage progressions
  const skyOpacity = animate({ from: 0, to: 1, start: 0, end: 1.2, ease: Easing.easeOutCubic })(t);
  const fieldOpacity = animate({ from: 0, to: 1, start: 0.6, end: 2.2, ease: Easing.easeOutCubic })(t);
  const starGrowth = animate({ from: 0, to: 1, start: 1.5, end: 4.0, ease: Easing.easeOutQuart })(t);
  const haloPulse = 0.85 + 0.15 * Math.sin(t * 1.4);
  const captionOpacity = interpolate(
    [2.6, 3.4, 5.6, 6.3],
    [0,    1,   1,   0],
    Easing.easeInOutCubic
  )(t);
  const labelOpacity = interpolate(
    [3.8, 4.5, 5.6, 6.3],
    [0,    1,   1,   0],
    Easing.easeInOutCubic
  )(t);

  // Compass arc rotation (subtle navigational motif)
  const arcRotate = -90 + t * 6;
  const arcOpacity = interpolate([3.0, 4.0, 5.6, 6.3], [0, 0.55, 0.55, 0])(t);

  return (
    <div style={{ position: 'absolute', inset: 0, background: Suhail.navyDeep }}>
      {/* Sky gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 38%, #1A2A40 0%, #0B1828 35%, #060D18 70%, #03070E 100%)`,
        opacity: skyOpacity,
      }} />

      {/* Stars */}
      <div style={{ opacity: fieldOpacity }}>
        <Starfield count={140} seed={3} />
      </div>

      {/* Compass arc — concentric circles + degree ticks */}
      <div style={{
        position: 'absolute',
        left: starX, top: starY,
        width: 0, height: 0,
        opacity: arcOpacity,
        transform: `rotate(${arcRotate}deg)`,
      }}>
        {[700, 900, 1180].map((r, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: -r, top: -r,
            width: r * 2, height: r * 2,
            borderRadius: '50%',
            border: `1px solid ${Suhail.ruleNightSoft}`,
          }} />
        ))}
        {/* degree ticks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i / 24) * Math.PI * 2;
          const r1 = 1180, r2 = 1220;
          return (
            <div key={i} style={{
              position: 'absolute',
              left: Math.cos(ang) * r1 - 1, top: Math.sin(ang) * r1 - 1,
              width: 2, height: 40,
              transform: `rotate(${(ang * 180) / Math.PI + 90}deg)`,
              transformOrigin: 'center top',
              background: Suhail.ruleNightSoft,
            }} />
          );
        })}
      </div>

      {/* Canopus star */}
      <CanopusStar x={starX} y={starY} size={620} progress={starGrowth} glow={haloPulse * starGrowth} />

      {/* Caption — small caps astronomical label */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: starY + 380,
        textAlign: 'center',
        opacity: captionOpacity,
        fontFamily: Type.mono,
        fontSize: 36,
        letterSpacing: '0.42em',
        color: Suhail.goldSoft,
        textTransform: 'uppercase',
      }}>
        α &nbsp; C a r i n a e
      </div>
      <div style={{
        position: 'absolute',
        left: 0, right: 0, top: starY + 460,
        textAlign: 'center',
        opacity: labelOpacity,
        fontFamily: Type.serif,
        fontSize: 88,
        letterSpacing: '0.04em',
        color: '#F2EDE3',
        fontStyle: 'italic',
        fontWeight: 300,
      }}>
        Canopus.
      </div>

      {/* Coordinates / catalog readout — tiny technical detail */}
      <div style={{
        position: 'absolute',
        left: 160, bottom: 220,
        opacity: arcOpacity * 0.9,
        fontFamily: Type.mono,
        fontSize: 22,
        letterSpacing: '0.16em',
        color: Suhail.ruleNight,
        lineHeight: 1.6,
      }}>
        06h 23m 57s · −52°41′44″<br/>
        the southern reference<br/>
        for arab navigators
      </div>

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%)',
        pointerEvents: 'none',
      }} />
    </div>
  );
}

window.SceneOpening = SceneOpening;
