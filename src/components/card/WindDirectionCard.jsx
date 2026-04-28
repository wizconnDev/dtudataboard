import React, { useEffect, useMemo, useState } from "react";

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

// 0=N, 90=E, 180=S, 270=W
function cardinal8(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const i = Math.round((deg % 360) / 45) % 8;
  return dirs[i];
}

export default function WindDirectionCard({
  title = "Wind Direction",
  deg,
  mode = "from", // "from" 表示风从哪里来；"to" 表示风吹向哪里
}) {
  const valid = Number.isFinite(deg);
  const raw = valid ? ((deg % 360) + 360) % 360 : null;

  const shown = raw == null ? null : mode === "to" ? (raw + 180) % 360 : raw;
  const label = shown == null ? "--" : `${Math.round(shown)}°`;
  const card = shown == null ? "--" : cardinal8(shown);

  // SVG 几何
  const size = 260;
  const cx = 130;
  const cy = 130;
  const r = 96;

  // 把 shown(0~359) 转成“要显示的角度”（from/to 你已经处理过）
  const target = shown; // 0~359

  // 平滑显示的角度（可超过 360，用于避免跳转）
  const [smoothDeg, setSmoothDeg] = useState(null);

  useEffect(() => {
    if (target == null) return;

    setSmoothDeg((prev) => {
      if (prev == null) return target;

      // prev 可能是累计角度（比如 370），先归一到 0~360 用来计算差值
      const prevNorm = ((prev % 360) + 360) % 360;

      // 计算最短角差：范围 -180..180
      let delta = target - prevNorm;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;

      // 新角度 = 旧累计角度 + 最短差值
      return prev + delta;
    });
  }, [target]);

  // 主题色：青蓝系（更像 Apple Watch 的“发光圈”）
  const ringA = "#2DE2FF"; // cyan
  const ringB = "#4C7DFF"; // blue
  const needleA = "#EAF7FF"; // needle highlight
  const needleB = "#2DE2FF";

  return (
    <div className="card windDirCard">
      <div className="cardHeader">
        <div className="cardTitle">{title}</div>
        <div className="badge">Live</div>
      </div>

      {/* ✅ 这一层就是“左右/上下切换”的容器 */}
      <div className="windWrap">
        {/* 左：表盘 */}
        <div className="windDial">
          <svg width={size} height={size} viewBox="0 0 260 260">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={ringA} stopOpacity="0.95" />
                <stop offset="100%" stopColor={ringB} stopOpacity="0.75" />
              </linearGradient>

              <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feColorMatrix
                  in="blur"
                  type="matrix"
                  values="
                  0 0 0 0 0
                  0 1 0 0 0.75
                  0 0 1 0 1
                  0 0 0 0.9 0"
                  result="glowColor"
                />
                <feMerge>
                  <feMergeNode in="glowColor" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="2"
            />

            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="url(#ringGrad)"
              strokeWidth="2.5"
              opacity="0.9"
              filter="url(#glow)"
            />

            {Array.from({ length: 12 }).map((_, i) => {
              const a = i * 30;
              const th = degToRad(a);
              const inner = i % 3 === 0 ? r - 10 : r - 6;
              const outer = r + 6;

              const x1 = cx + inner * Math.sin(th);
              const y1 = cy - inner * Math.cos(th);
              const x2 = cx + outer * Math.sin(th);
              const y2 = cy - outer * Math.cos(th);

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth={i % 3 === 0 ? 2 : 1.2}
                  strokeLinecap="round"
                />
              );
            })}

            {[
              { t: "N", x: cx, y: cy - r - 16 },
              { t: "E", x: cx + r + 18, y: cy + 4 },
              { t: "S", x: cx, y: cy + r + 28 },
              { t: "W", x: cx - r - 18, y: cy + 4 },
            ].map((it) => (
              <text
                key={it.t}
                x={it.x}
                y={it.y}
                textAnchor="middle"
                fill="rgba(255,255,255,0.75)"
                fontSize="12"
                fontWeight="600"
              >
                {it.t}
              </text>
            ))}

            {smoothDeg != null ? (
              <g
                style={{
                  transformOrigin: `${cx}px ${cy}px`,
                  transform: `rotate(${smoothDeg}deg)`,
                  transition: "transform 1000ms cubic-bezier(.2,.8,.2,1)",
                }}
              >
                {mode === "from" ? (
                  <>
                    <line
                      x1={cx}
                      y1={cy - r}
                      x2={cx}
                      y2={cy - 16}
                      stroke={ringA}
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`${cx},${cy - 4} ${cx - 10},${cy - 22} ${cx + 10},${cy - 22}`}
                      fill={ringA}
                    />
                  </>
                ) : (
                  <>
                    <line
                      x1={cx}
                      y1={cy - 16}
                      x2={cx}
                      y2={cy - r}
                      stroke={ringA}
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`${cx},${cy - r} ${cx - 10},${cy - (r - 18)} ${cx + 10},${cy - (r - 18)}`}
                      fill={ringA}
                    />
                  </>
                )}
              </g>
            ) : (
              <circle cx={cx} cy={cy} r="5" fill="rgba(255,255,255,0.25)" />
            )}

            <circle cx={cx} cy={cy} r="5" fill={ringA} />
          </svg>
        </div>

        {/* 右：信息区 */}
        <div className="windMeta">
          <div className="windDeg">{label}</div>
          <div className="windSub">
            {mode === "from" ? `${card} (from)` : `${card} (to)`}
          </div>

          <div className="windBar">
            <div
              className="windBarFill"
              style={{ width: `${shown == null ? 0 : (shown / 360) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
