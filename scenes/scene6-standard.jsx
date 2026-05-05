// Scene 6 — The standard. A single sentence on dark ground. Gravitas.
// 38.5 → 44.5s

function SceneStandard() {
  const { localTime } = useSprite();
  const t = localTime;

  // Ink wipes up from below
  const inkY = interpolate([0, 0.9], [CANVAS_H, 0], Easing.easeInOutQuart)(t);
  const ruleW = interpolate([1.0, 1.8], [0, 1], Easing.easeOutQuart)(t);
  const exitOp = interpolate([5.2, 6.0], [1, 0], Easing.easeInCubic)(t);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: Suhail.ink,
        transform: `translateY(${inkY}px)`,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, #1A1F28 0%, #0E1116 60%, #050709 100%)',
        }} />
        <Starfield count={40} seed={11} opacity={0.35} />

        <div style={{ opacity: exitOp }}>
          {/* Eyebrow */}
          <div style={{
            position: 'absolute',
            left: 0, right: 0, top: CANVAS_H * 0.20,
            textAlign: 'center',
            fontFamily: Type.sans,
            fontSize: 38,
            letterSpacing: '0.5em',
            color: Suhail.goldSoft,
            textTransform: 'uppercase',
            fontWeight: 500,
            opacity: interpolate([1.2, 1.8], [0, 1])(t),
          }}>
            T H E &nbsp; S T A N D A R D
          </div>

          {/* Rule */}
          <div style={{
            position: 'absolute',
            left: '50%', top: CANVAS_H * 0.235,
            transform: `translateX(-50%) scaleX(${ruleW})`,
            transformOrigin: 'center',
            width: 280, height: 1,
            background: Suhail.gold,
          }} />

          {/* The sentence */}
          <div style={{ position: 'absolute', left: 180, right: 180, top: CANVAS_H * 0.31 }}>
            <SplitText
              x={0} y={0} width="100%" align="center"
              font={Type.serif} size={210} weight={300}
              color="#F2EDE3" lineHeight={1.10} letterSpacing="-0.02em"
              stagger={0.10} entryStart={1.6} entryDur={0.7}
             text="Quality is enforced" />
          </div>

          <div style={{ position: 'absolute', left: 180, right: 180, top: CANVAS_H * 0.40 }}>
            <SplitText
              x={0} y={0} width="100%" align="center"
              font={Type.serif} size={210} weight={300}
              color="#F2EDE3" lineHeight={1.10} letterSpacing="-0.02em"
              stagger={0.10} entryStart={2.4} entryDur={0.7}
             text="by protocol," />
          </div>

          <div style={{ position: 'absolute', left: 180, right: 180, top: CANVAS_H * 0.49 }}>
            <SplitText
              x={0} y={0} width="100%" align="center"
              font={Type.serif} size={210} weight={300}
              color={Suhail.gold} lineHeight={1.10} letterSpacing="-0.02em"
              italic={true}
              stagger={0.10} entryStart={3.0} entryDur={0.7}
             text="not by hope." />
          </div>

          {/* The four pillars — small ledger */}
          <div style={{
            position: 'absolute',
            left: 180, right: 180, top: CANVAS_H * 0.66,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '60px 100px',
            opacity: interpolate([4.0, 4.7], [0, 1], Easing.easeOutCubic)(t),
          }}>
            {[
              { num: '01', label: 'Written scoping' },
              { num: '02', label: 'Partner-led delivery' },
              { num: '03', label: 'Independent review' },
              { num: '04', label: 'Full sourcing & traceability' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 32,
                paddingTop: 32,
                borderTop: `1px solid ${Suhail.ruleNightSoft}`,
              }}>
                <div style={{
                  fontFamily: Type.mono,
                  fontSize: 32,
                  color: Suhail.goldSoft,
                  letterSpacing: '0.16em',
                }}>
                  {item.num}
                </div>
                <div style={{
                  fontFamily: Type.serif,
                  fontSize: 62,
                  fontWeight: 300,
                  color: '#F2EDE3',
                  letterSpacing: '-0.01em',
                }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.SceneStandard = SceneStandard;
