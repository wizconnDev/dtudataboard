import { useEffect, useState } from "react";
import { fetchLiveSoil } from "../../services/api";

function fmt(v, digits = 1) {
  if (v === null || v === undefined) return "--";
  const n = Number(v);
  if (Number.isNaN(n)) return "--";
  return n.toFixed(digits);
}

function agoSec(ts) {
  if (!ts) return "--";
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  return String(s);
}

function Card({ title, sub, badge, value, unit }) {
  return (
    <div className="card" style={{ height: 220 }}>
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub">{sub}</div>
        </div>
        <div className="badge">{badge}</div>
      </div>

      <div className="cardBody">
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 0.5 }}>
          {value}
          {unit}
        </div>
        <div style={{ opacity: 0.7, marginTop: 6 }}>
          last update: {agoSec(badge === "Live" ? undefined : undefined)}
        </div>
      </div>
    </div>
  );
}

export default function SoilCard() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    async function tick() {
      try {
        const x = await fetchLiveSoil();
        if (!alive) return;
        setD(x);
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
  }, []);

  const noData = !d || d.err;

  // 统一：有数据就 Live，否则 Soon/No data
  const badge = noData ? "Soon" : "Live";
  const ts = noData ? null : d.ts;

  const hum = noData ? "--" : fmt(d.soilHum, 1);
  const temp = noData ? "--" : fmt(d.soilTemp, 1);

  return (
    <>
      <div className="span-6">
        <div className="card" style={{ height: 220 }}>
          <div className="cardHeader">
            <div>
              <div className="cardTitle">Soil Moisture</div>
              <div className="cardSub">RS485 soil sensor</div>
            </div>
            <div className="badge">{badge}</div>
          </div>

          <div className="cardBody">
            <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 0.5 }}>
              {hum}%
            </div>
            <div style={{ opacity: 0.7, marginTop: 6 }}>
              last update: {ts ? agoSec(ts) : "--"} sec ago
            </div>
            {err ? (
              <div style={{ marginTop: 10, opacity: 0.75 }}>error: {err}</div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="span-6">
        <div className="card" style={{ height: 220 }}>
          <div className="cardHeader">
            <div>
              <div className="cardTitle">Soil Temperature</div>
              <div className="cardSub">RS485 soil sensor</div>
            </div>
            <div className="badge">{badge}</div>
          </div>

          <div className="cardBody">
            <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 0.5 }}>
              {temp}°C
            </div>
            <div style={{ opacity: 0.7, marginTop: 6 }}>
              last update: {ts ? agoSec(ts) : "--"} sec ago
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
