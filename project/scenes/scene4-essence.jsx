// Scene 4 — Essence: who we are, where we are.
// 19.0 → 25.5s

function SceneEssence() {
  const { localTime } = useSprite();
  const t = localTime;

  const op = interpolate([0, 0.6, 5.6, 6.4], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
  const ruleW = interpolate([0.4, 1.2], [0, 1], Easing.easeOutQuart)(t);

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: Suhail.paper,
      opacity: op,
    }}>
      <Grain opacity={0.08} />
      <FrameChrome section="0 2" sectionTitle="ESSENCE" page={3} total={10} />

      {/* Eyebrow */}
      <div style={{
        position: 'absolute',
        left: 180, top: CANVAS_H * 0.16,
        fontFamily: Type.sans,
        fontSize: 36,
        letterSpacing: '0.42em',
        color: Suhail.gold,
        textTransform: 'uppercase',
        fontWeight: 500,
      }}>
        Essence
      </div>

      {/* Rule */}
      <div style={{
        position: 'absolute',
        left: 180, top: CANVAS_H * 0.20,
        width: 1800, height: 1,
        background: Suhail.rule,
        transform: `scaleX(${ruleW})`,
        transformOrigin: 'left',
      }} />

      {/* Section title */}
      <SplitText
        x={180} y={CANVAS_H * 0.225} width={1800}
        font={Type.serif} size={140} weight={300}
        color={Suhail.ink} letterSpacing="-0.02em"
        stagger={0.07} entryStart={0.5} entryDur={0.7}
       text="A senior advisory company." />

      {/* Body — set in narrow column, editorial */}
      <SplitText
        x={180} y={CANVAS_H * 0.40} width={1800}
        font={Type.serif} size={84} weight={300} italic={false}
        color={Suhail.ink} lineHeight={1.25} letterSpacing="-0.005em"
        stagger={0.04} entryStart={1.4} entryDur={0.55}
       text="Headquartered in Baghdad. Trilingual by design. Tri-cultural by inheritance." />

      {/* Languages — set as ledger */}
      <div style={{
        position: 'absolute',
        left: 180, top: CANVAS_H * 0.58,
        right: 180,
        opacity: interpolate([2.6, 3.3, 5.6, 6.4], [0, 1, 1, 0])(t),
      }}>
        <div style={{
          fontFamily: Type.sans,
          fontSize: 26,
          letterSpacing: '0.4em',
          color: Suhail.fog,
          textTransform: 'uppercase',
          fontWeight: 500,
          marginBottom: 40,
        }}>
          Worked in
        </div>
        {[
          { en: 'Arabic',  native: 'العربية',  meta: 'Federal & ministerial primacy' },
          { en: 'English', native: 'English',  meta: 'International counterparty default' },
          { en: 'Kurdish', native: 'کوردی',     meta: 'Kurdistan region engagement' },
        ].map((lang, i) => {
          const rowOp = interpolate(
            [2.8 + i * 0.25, 3.5 + i * 0.25],
            [0, 1],
            Easing.easeOutCubic,
          )(t);
          const rowY = (1 - rowOp) * 30;
          return (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '420px 1fr auto',
              alignItems: 'baseline',
              gap: 80,
              padding: '38px 0',
              borderTop: i === 0 ? `1px solid ${Suhail.rule}` : 'none',
              borderBottom: `1px solid ${Suhail.rule}`,
              opacity: rowOp,
              transform: `translateY(${rowY}px)`,
            }}>
              <div style={{
                fontFamily: Type.serif,
                fontSize: 88,
                fontWeight: 300,
                color: Suhail.ink,
              }}>
                {lang.en}
              </div>
              <div style={{
                fontFamily: lang.en === 'Arabic' ? Type.arabic : Type.serif,
                fontSize: 76,
                color: Suhail.fog,
                fontStyle: lang.en === 'Arabic' ? 'normal' : 'italic',
                fontWeight: 300,
                direction: lang.en === 'Arabic' ? 'rtl' : 'ltr',
                textAlign: 'left',
              }}>
                {lang.native}
              </div>
              <div style={{
                fontFamily: Type.mono,
                fontSize: 22,
                letterSpacing: '0.16em',
                color: Suhail.fogDark,
                textTransform: 'uppercase',
                textAlign: 'right',
                maxWidth: 480,
                lineHeight: 1.4,
              }}>
                {lang.meta}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer aphorism */}
      <div style={{
        position: 'absolute',
        left: 180, right: 180, bottom: CANVAS_H * 0.10,
        textAlign: 'center',
        fontFamily: Type.serif,
        fontSize: 56,
        fontStyle: 'italic',
        color: Suhail.fog,
        fontWeight: 300,
        letterSpacing: '0.01em',
        opacity: interpolate([4.4, 5.0, 5.6, 6.4], [0, 1, 1, 0])(t),
      }}>
        — built for the principal, not the procurement queue.
      </div>
    </div>
  );
}

window.SceneEssence = SceneEssence;
