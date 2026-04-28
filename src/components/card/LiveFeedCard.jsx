import { useEffect, useState } from "react";
import { fetchLiveTcp } from "../../services/api";

export default function LiveFeedCard() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [weather, setWeather] = useState({});

  useEffect(() => {
    let alive = true;

    async function tick() {
      try {
        const data = await fetchLiveTcp(50);
        if (!alive) return;
        setRows(data);
        setErr("");
      } catch (e) {
        if (!alive) return;
        setErr(String(e?.message || e));
      }
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">Live TCP RX</div>
          <div className="cardSub">Source: /api/live/tcp?n=50 • refresh 1s</div>
        </div>
        <div className="badge">{rows.length} frames</div>
      </div>

      {err ? (
        <div className="hint" style={{ color: "rgba(255,90,122,.95)" }}>
          {err}
        </div>
      ) : null}

      <div
        style={{
          marginTop: 10,
          maxHeight: 450,
          overflow: "auto",
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,.08)",
          background: "rgba(0,0,0,.22)",
          padding: 12,
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          fontSize: 12,
          lineHeight: 1.45,
          whiteSpace: "pre-wrap",
        }}
      >
        {rows.map((f, i) => {
          const ts = new Date(f.ts).toLocaleString();
          return (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ color: "rgba(255,255,255,.78)" }}>
                [{ts}] from {f.remote} len={f.len}
              </div>
              <div style={{ color: "rgba(99,212,113,.95)" }}>HEX: {f.hex}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
