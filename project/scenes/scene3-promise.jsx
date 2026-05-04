// Scene 3 — Brand promise on cream paper. The pivotal type moment.
// 12.5 → 19.0s

function ScenePromise() {
  const { localTime } = useSprite();
  const t = localTime;

  // Paper sweeps in from below over the navy
  const paperY = interpolate([0, 0.9], [CANVAS_H, 0], Easing.easeInOutQuart)(t);
  const chromeOp = interpolate([1.0, 1.6], [0, 1], Easing.easeOutCubic)(t);
  const ruleW = interpolate([1.2, 2.0], [0, 1], Easing.easeOutQuart)(t);
  const exitOp = interpolate([5.6, 6.4], [1, 0], Easing.easeInCubic)(t);
  const exitY = interpolate([5.6, 6.4], [0, -40])(t);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Paper sliding up */}
      <div style={{
        position: 'absolute', inset: 0,
        background: Suhail.paper,
        transform: `translateY(${paperY}px)`,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(140,120,80,0.10) 100%)',
        }} />
        <Grain opacity={0.08} />

        <div style={{ opacity: chromeOp * exitOp, transform: `translateY(${exitY}px)` }}>
          <FrameChrome
            section="0 2"
            sectionTitle="ESSENCE"
            page={2}
            total={10}
          />
        </div>

        {/* Section number — large editorial numeral */}
        <div style={{
          position: 'absolute',
          left: 0, right: 0, top: CANVAS_H * 0.18,
          textAlign: 'center',
          fontFamily: Type.serif,
          fontSize: 52,
          fontStyle: 'italic',
          color: Suhail.fog,
          opacity: chromeOp * exitOp,
          fontWeight: 300,
          letterSpacing: '0.02em',
        }}>
          The brand promise.
        </div>

        {/* Hairline */}
        <div style={{
          position: 'absolute',
          left: '50%', top: CANVAS_H * 0.24,
          transform: `translateX(-50%) scaleX(${ruleW * exitOp})`,
          width: 200, height: 1,
          background: Suhail.gold,
          transformOrigin: 'center',
        }} />

        {/* The promise — large display serif */}
        <div style={{
          position: 'absolute',
          left: 180, right: 180, top: CANVAS_H * 0.31,
          textAlign: 'center',
          opacity: exitOp,
          transform: `translateY(${exitY}px)`,
        }}>
          <SplitText
            x={0} y={0} width="100%" align="center"
            font={Type.serif}
            size={260}
            weight={300}
            color={Suhail.ink}
            lineHeight={1.05}
            letterSpacing="-0.02em"
            italic={false}
            stagger={0.18}
            entryStart={1.6}
            entryDur={0.9}
           text="A fixed point" />
        </div>

        <div style={{
          position: 'absolute',
          left: 180, right: 180, top: CANVAS_H * 0.42,
          textAlign: 'center',
          opacity: exitOp,
          transform: `translateY(${exitY}px)`,
        }}>
          <SplitText
            x={0} y={0} width="100%" align="center"
            font={Type.serif}
            size={260}
            weight={300}
            color={Suhail.ink}
            lineHeight={1.05}
            letterSpacing="-0.02em"
            italic={true}
            stagger={0.18}
            entryStart={2.4}
            entryDur={0.9}
           text="in changing" />
        </div>

        <div style={{
          position: 'absolute',
          left: 180, right: 180, top: CANVAS_H * 0.53,
          textAlign: 'center',
          opacity: exitOp,
          transform: `translateY(${exitY}px)`,
        }}>
          <SplitText
            x={0} y={0} width="100%" align="center"
            font={Type.serif}
            size={260}
            weight={300}
            color={Suhail.ink}
            lineHeight={1.05}
            letterSpacing="-0.02em"
            italic={true}
            stagger={0.18}
            entryStart={3.0}
            entryDur={0.9}
           text="conditions." />
        </div>

        {/* Star punctuation */}
        <div style={{
          position: 'absolute',
          left: 0, right: 0, top: CANVAS_H * 0.68,
          textAlign: 'center',
        }}>
          <div style={{
            display: 'inline-block',
            position: 'relative',
            opacity: interpolate([3.6, 4.3, 5.6, 6.4], [0, 1, 1, 0])(t) * exitOp,
          }}>
            <CanopusStar x={0} y={0} size={140} progress={1} glow={0.7} color={Suhail.gold} />
          </div>
        </div>

        {/* Footer — attribution */}
        <div style={{
          position: 'absolute',
          left: 0, right: 0, top: CANVAS_H * 0.78,
          textAlign: 'center',
          fontFamily: Type.sans,
          fontSize: 36,
          letterSpacing: '0.5em',
          color: Suhail.fog,
          opacity: interpolate([4.0, 4.7, 5.6, 6.4], [0, 1, 1, 0])(t) * exitOp,
          textTransform: 'uppercase',
          fontWeight: 500,
        }}>
          B R A N D &nbsp; P R O M I S E
        </div>
      </div>
    </div>
  );
}

window.ScenePromise = ScenePromise;
