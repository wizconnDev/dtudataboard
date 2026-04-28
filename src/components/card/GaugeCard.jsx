export default function GaugeCard({
  title,
  value,
  unit = "%",
  subtitle,
  hint,
}) {
  const v = Math.max(0, Math.min(100, Number(value ?? 0)));
  const deg = (v / 100) * 180;

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub">{subtitle}</div>
        </div>
        <div className="badge">
          {v}
          {unit}
        </div>
      </div>

      <div style={{ position: "relative", height: 160 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            paddingTop: 12,
          }}
        >
          <div style={{ width: 260, height: 130, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 130,
                borderTopLeftRadius: 260,
                borderTopRightRadius: 260,
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.08)",
                borderBottom: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 130,
                borderTopLeftRadius: 260,
                borderTopRightRadius: 260,
                background: "rgba(99,212,113,.20)",
                clipPath: `polygon(0 100%, 100% 100%, 100% 0, 0 0)`,
                transformOrigin: "bottom center",
                transform: `rotate(${deg - 180}deg)`,
                filter: "blur(.0px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 0,
                width: 10,
                height: 10,
                borderRadius: 999,
                transform: "translateX(-50%)",
                background: "rgba(255,255,255,.85)",
              }}
            />
          </div>
        </div>
      </div>

      {hint ? <div className="hint">{hint}</div> : null}
    </div>
  );
}
