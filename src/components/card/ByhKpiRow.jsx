import { useEffect, useState } from "react";
import { fetchLiveByh } from "../../services/api";

function fmt(v, digits = 1) {
  if (v === null || v === undefined) return "--";
  const n = Number(v);
  if (Number.isNaN(n)) return "--";
  return n.toFixed(digits);
}

function fmtInt(v) {
  if (v === null || v === undefined) return "--";
  const n = Number(v);
  if (Number.isNaN(n)) return "--";
  return String(Math.round(n));
}

function KpiCard({ title, value, unit, sub, color = "green" }) {
  return (
    <div className="card" style={{ height: 140 }}>
      <div className="cardHeader">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className={`dot ${color}`} />
            <div className="cardTitle">{title}</div>
          </div>
        </div>
        <div className="badge">Live</div>
      </div>

      <div
        style={{ padding: 16, display: "flex", alignItems: "baseline", gap: 8 }}
      >
        <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1 }}>
          {value}
        </div>
        <div style={{ opacity: 0.8 }} className={`unit ${color}`}>
          {unit}
        </div>
      </div>
    </div>
  );
}

export default function ByhKpiRow() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;

    async function tick() {
      try {
        const x = await fetchLiveByh();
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

  if (err) {
    return (
      <div className="card" style={{ padding: 16 }}>
        BYH error: {err}
      </div>
    );
  }

  // d 可能包含 { ts, hum, temp, press, lux, noise, pm25, pm10 } 或 { err: "no BYH frame yet" }
  const noData = !d || d.err;

  return (
    <div className="kpiRow">
      <KpiCard
        title="Temperature"
        value={noData ? "--" : fmt(d.temp, 1)}
        unit="°C"
        sub="BYH"
        color="blue"
      />
      <KpiCard
        title="Humidity"
        value={noData ? "--" : fmt(d.hum, 1)}
        unit="%"
        sub="BYH"
        color="blue"
      />
      <KpiCard
        title="Pressure"
        value={noData ? "--" : fmt(d.press, 1)}
        unit="kPa"
        sub="BYH"
        color="blue"
      />
      <KpiCard
        title="Lux"
        value={noData ? "--" : fmtInt(d.lux)}
        unit=""
        sub="BYH"
        color="blue"
      />
      <KpiCard
        title="CO2"
        value={noData ? "--" : fmtInt(d.co2)}
        unit="ppm"
        sub="BYH"
        color="blue"
      />
    </div>
  );
}
