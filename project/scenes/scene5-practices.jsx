// Scene 5 — Five practices. Editorial ledger that builds row by row.
// 25.5 → 38.5s (13s)

const PRACTICES = [
  { roman: 'i.',   key: 'STRATEGY',       title: 'Strategic Consulting',       blurb: 'Market entry · organisational design · transformation.' },
  { roman: 'ii.',  key: 'RESEARCH',       title: 'Market & Policy Research',   blurb: 'Primary studies, decision-ready, fully sourced.' },
  { roman: 'iii.', key: 'COMMUNICATIONS', title: 'Public Relations',           blurb: 'Reputation · public affairs · crisis · in three languages.' },
  { roman: 'iv.',  key: 'EVENTS',         title: 'Event Management',           blurb: 'Summits, briefings, ministerial-level engagements.' },
  { roman: 'v.',   key: 'PROTOCOL',       title: 'Protocol Services',          blurb: 'VIP delegations, ceremonies, sensitive bilateral meetings.' },
];

function ScenePractices() {
  const { localTime } = useSprite();
  const t = localTime;

  const op = interpolate([0, 0.6, 12.0, 12.8], [0, 1, 1, 0])(t);
  const ruleW = interpolate([0.4, 1.2], [0, 1], Easing.easeOutQuart)(t);

  return (
    <div style={{ position: 'absolute', inset: 0, background: Suhail.paper, opacity: op }}>
      <Grain opacity={0.08} />
      <FrameChrome section="0 3" sectionTitle="PRACTICES" page={4} total={10} />

      {/* Eyebrow */}
      <div style={{
        position: 'absolute',
        left: 180, top: CANVAS_H * 0.13,
        fontFamily: Type.sans,
        fontSize: 36,
        letterSpacing: '0.42em',
        color: Suhail.gold,
        textTransform: 'uppercase',
        fontWeight: 500,
      }}>
        Practices
      </div>

      <div style={{
        position: 'absolute',
        left: 180, top: CANVAS_H * 0.165,
        width: 1800, height: 1,
        background: Suhail.rule,
        transform: `scaleX(${ruleW})`,
        transformOrigin: 'left',
      }} />

      {/* Header */}
      <SplitText
        x={180} y={CANVAS_H * 0.185} width={1800}
        font={Type.serif} size={150} weight={300}
        color={Suhail.ink} letterSpacing="-0.02em"
        lineHeight={1.0}
        stagger={0.06} entryStart={0.4} entryDur={0.7}
       text="Five practices," />
      <SplitText
        x={180} y={CANVAS_H * 0.235} width={1800}
        font={Type.serif} size={150} weight={300}
        color={Suhail.ink} letterSpacing="-0.02em" italic={true}
        lineHeight={1.0}
        stagger={0.06} entryStart={0.85} entryDur={0.7}
       text="one standard." />

      {/* The ledger of practices */}
      <div style={{
        position: 'absolute',
        left: 180, right: 180, top: CANVAS_H * 0.35,
      }}>
        {PRACTICES.map((p, i) => {
          const rowStart = 1.8 + i * 1.2;
          const rowOp = interpolate([rowStart, rowStart + 0.5], [0, 1], Easing.easeOutCubic)(t);
          const rowY = (1 - rowOp) * 50;
          // Active highlight passes through the rows: each is "lit" briefly
          const liveStart = rowStart + 0.1;
          const liveEnd = liveStart + 1.6;
          const isLive = t >= liveStart && t < liveEnd;
          const liveT = interpolate([liveStart, liveStart + 0.4, liveEnd - 0.4, liveEnd],
                                    [0, 1, 1, 0])(t);

          return (
            <div key={i} style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: '120px 360px 1fr',
              alignItems: 'baseline',
              gap: 40,
              padding: '52px 0',
              borderTop: `1px solid ${Suhail.rule}`,
              borderBottom: i === PRACTICES.length - 1 ? `1px solid ${Suhail.rule}` : 'none',
              opacity: rowOp,
              transform: `translateY(${rowY}px)`,
            }}>
              {/* Live indicator — gold dot bleeding into left margin */}
              <div style={{
                position: 'absolute',
                left: -60, top: '50%',
                transform: 'translateY(-50%)',
                width: 16, height: 16,
                borderRadius: '50%',
                background: Suhail.gold,
                opacity: liveT,
                boxShadow: `0 0 30px 6px ${Suhail.gold}`,
              }} />

              {/* Roman numeral */}
              <div style={{
                fontFamily: Type.serif,
                fontSize: 76,
                fontStyle: 'italic',
                fontWeight: 300,
                color: isLive ? Suhail.gold : Suhail.fog,
                transition: 'color 200ms',
              }}>
                {p.roman}
              </div>

              {/* Key — small caps technical */}
              <div style={{
                fontFamily: Type.mono,
                fontSize: 26,
                letterSpacing: '0.28em',
                color: Suhail.fogDark,
                textTransform: 'uppercase',
                paddingTop: 18,
              }}>
                {p.key}
              </div>

              {/* Title + blurb */}
              <div>
                <div style={{
                  fontFamily: Type.serif,
                  fontSize: 92,
                  fontWeight: 300,
                  color: Suhail.ink,
                  letterSpacing: '-0.015em',
                  lineHeight: 1.05,
                }}>
                  {p.title}
                </div>
                <div style={{
                  marginTop: 18,
                  fontFamily: Type.serif,
                  fontSize: 42,
                  fontStyle: 'italic',
                  fontWeight: 300,
                  color: Suhail.fog,
                  lineHeight: 1.3,
                  letterSpacing: '0.005em',
                }}>
                  {p.blurb}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer line */}
      <div style={{
        position: 'absolute',
        left: 180, right: 180, bottom: CANVAS_H * 0.06,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 48,
        fontStyle: 'italic',
        color: Suhail.fog,
        fontWeight: 300,
        opacity: interpolate([10.0, 10.8, 12.0, 12.8], [0, 1, 1, 0])(t),
      }}>
        Drawn upon individually, or together — as the question requires.
      </div>
    </div>
  );
}

window.ScenePractices = ScenePractices;
