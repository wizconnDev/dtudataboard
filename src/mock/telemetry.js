export function mockTrend(key = "windSpeed") {
  const now = Date.now();
  const arr = [];
  for (let i = 30; i >= 0; i--) {
    const t = new Date(now - i * 60_000);
    const label = t.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    let base = 5.5;
    if (key === "windSpeed") base = 5.5;
    if (key === "temp") base = 23;
    if (key === "humidity") base = 55;

    const jitter = (Math.sin(i / 3) + Math.random() * 0.6) * 0.8;
    arr.push({ t: label, v: Number((base + jitter).toFixed(2)) });
  }
  return arr;
}
