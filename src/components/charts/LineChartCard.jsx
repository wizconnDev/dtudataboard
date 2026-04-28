import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { fetchSeries } from "../../services/api";

export default function LineChartCard({ title, seriesKey }) {
  const [data, setData] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    async function tick() {
      try {
        const key = seriesKey === "windSpeed" ? "ws" : "wd";
        const rows = await fetchSeries(key, 200);
        if (!alive) return;
        setData(rows);
        setErr("");
      } catch (e) {
        if (!alive) return;
        setErr(String(e?.message || e));
      }
    }

    tick();
    const id = setInterval(tick, 3000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [seriesKey]);

  // ✅ 当前值：取最后一个点的 v
  const latestV = useMemo(() => {
    if (!data || data.length === 0) return null;
    const last = data[data.length - 1];
    const v = Number(last?.v);
    return Number.isFinite(v) ? v : null;
  }, [data]);

  const unit = seriesKey === "windSpeed" ? "m/s" : "°";

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
        </div>

        {/* ✅ 右上角显示当前值 + badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            title="Latest value"
            style={{
              minWidth: 92,
              textAlign: "right",
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 0.2,
              opacity: latestV == null ? 0.55 : 1,
            }}
          >
            {latestV == null ? "--" : latestV.toFixed(1)}
            <span style={{ marginLeft: 6, fontSize: 12, opacity: 0.7 }}>
              {unit}
            </span>
          </div>
          <div className="badge">Chart</div>
        </div>
      </div>

      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <linearGradient id="lineGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2de2ff" stopOpacity={1} />
                <stop offset="100%" stopColor="#4c7dff" stopOpacity={0.85} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="t"
              tick={{ fill: "rgba(255,255,255,.65)" }}
              tickFormatter={(ms) => new Date(ms).toLocaleTimeString()}
            />
            <YAxis tick={{ fill: "rgba(255,255,255,.65)" }} />

            <Tooltip
              contentStyle={{
                background: "rgba(12,16,22,.98)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: 12,
                color: "rgba(255,255,255,.9)",
              }}
              labelStyle={{ color: "rgba(255,255,255,.75)" }}
            />

            <Line
              type="monotone"
              dataKey="v"
              stroke="#2de2ff"
              strokeWidth={6}
              dot={false}
              activeDot={false}
              opacity={0.12}
            />

            <Line
              type="monotone"
              dataKey="v"
              stroke="url(#lineGlow)"
              strokeWidth={2.6}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 可选：显示错误 */}
      {err ? (
        <div style={{ padding: "10px 14px", color: "rgba(255,120,120,.9)" }}>
          {err}
        </div>
      ) : null}
    </div>
  );
}
