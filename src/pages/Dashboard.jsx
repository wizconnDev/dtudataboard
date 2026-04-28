import MapCard from "../components/card/MapCard";
import LineChartCard from "../components/charts/LineChartCard";

import WindDirectionCard from "../components/card/WindDirectionCard";
import ByhKpiRow from "../components/card/ByhKpiRow";
import SoilCard from "../components/card/SoilCard";

import { useEffect, useMemo, useState } from "react";
import { fetchLiveWeather } from "../services/api";

export default function Dashboard() {
  const [telemetry, setTelemetry] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let alive = true;

    async function load() {
      const live = await fetchLiveWeather(); // {ts, ws, wd, wdText}
      if (!alive) return;
      setTelemetry(live); // 直接复用 telemetry state，省事
    }

    load();
    const id = setInterval(load, 1000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const cards = useMemo(() => {
    const t = telemetry || {};
    const w = weather || {};
    return {
      deviceId: t.deviceId ?? "WZ-001",
      link: t.link ?? "NTN / Satellite",
      lastSeenSec: t.lastSeenSec ?? 10,
      location: t.location ?? { lat: -37.787, lon: 175.279 },

      windDir: t?.wd ?? 0,
      soilMoisture: t.soilMoisture ?? 32,

      temp: w.temp ?? 23.4,
      humidity: w.humidity ?? 56,
      pressure: w.pressure ?? 1012,
      aqi: w.aqi ?? 45,
    };
  }, [telemetry, weather]);

  return (
    <>
      <div className="pageTitle">
        <div className="h1">Weather Station Monitor</div>
      </div>

      {/* Row 1: Atmospheric KPI */}
      <div>
        <ByhKpiRow />
        <br />
      </div>

      <div className="grid">
        {/* Row 2: Wind */}

        <div className="span-4">
          <WindDirectionCard
            title="Wind Direction"
            deg={cards.windDir}
            sub="based on latest frame"
          />
        </div>

        <div className="span-8">
          <LineChartCard title="Wind Speed Trend" seriesKey="windSpeed" />
        </div>

        {/* Row 3: Soil placeholders */}
        <SoilCard />
      </div>
    </>
  );
}
