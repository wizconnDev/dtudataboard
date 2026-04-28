// ✅ 这里是你“留好接口”的核心文件：
// 后面你把 baseURL 指向 SpringBoot 域名即可
const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");
// 为空时：默认同域（推荐：nginx 反代到 8082）

async function jget(url) {
  const res = await fetch(url, { cache: "no-store" });
  const text = await res.text();

  if (!res.ok)
    throw new Error(
      `${res.status} ${res.statusText} @ ${url}\n${text.slice(0, 160)}`,
    );

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Not JSON @ ${url}\n${text.slice(0, 160)}`);
  }
}

// 1) 真实：来自你后端的 TCP LiveStore
export function fetchLiveTcp(n = 50) {
  return jget(`${API_BASE}/api/live/tcp?n=${n}`);
}

export function fetchLiveWeather() {
  return jget(`${API_BASE}/api/live/weather`);
}

export function fetchLiveByh() {
  return jget(`${API_BASE}/api/live/byh`);
}

export async function fetchLiveSoil() {
  const r = await fetch("/api/live/soil");
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export function fetchSeries(key, n = 200) {
  return jget(
    `${API_BASE}/api/history/series?key=${encodeURIComponent(key)}&n=${n}`,
  );
}

// 2) 预留：未来 MCU 解包后做成“结构化 telemetry”接口
// 例如：/api/telemetry/latest?device=WZ-001
export async function fetchTelemetry() {
  // 目前没有就返回占位，后面你实现后端再改这行即可
  return {
    deviceId: "WZ-001",
    link: "NTN / Satellite",
    lastSeenSec: 10,
    location: { lat: -37.787, lon: 175.279 },
    windSpeed: 5.6,
    windDir: 135,
    soilMoisture: 32,
  };
}

// ✅ 用 Open-Meteo：不需要 key
export async function fetchWeather(lat = -37.787, lon = 175.279) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,pressure_msl` +
    `&timezone=auto`;

  const data = await jget(url);

  // Open-Meteo 返回在 data.current 里
  const c = data?.current || {};

  return {
    temp: c.temperature_2m ?? null,
    humidity: c.relative_humidity_2m ?? null,
    pressure: c.pressure_msl ?? null,
    aqi: null, // Open-Meteo 这个 endpoint 不直接给 AQI（先留空）
  };
}
