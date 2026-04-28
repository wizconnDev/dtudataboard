import { Bell, Shield, CloudSun } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function pad2(n) {
  return String(n).padStart(2, "0");
}

export default function TopBar({ weather, onMenuClick }) {
  const [now, setNow] = useState(() => new Date());

  // 每秒更新时间（你也可以改成每分钟）
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dt = useMemo(() => {
    const y = now.getFullYear();
    const m = pad2(now.getMonth() + 1);
    const d = pad2(now.getDate());
    const hh = pad2(now.getHours());
    const mm = pad2(now.getMinutes());
    const ss = pad2(now.getSeconds());
    return {
      date: `${y}-${m}-${d}`,
      time: `${hh}:${mm}:${ss}`,
    };
  }, [now]);

  const w = weather || {};
  const temp = w.temp ?? null;

  return (
    <div className="topbar">
      <button
        type="button"
        className="menuBtn"
        onClick={() => {
          console.log("menu clicked");
          onMenuClick();
        }}
      >
        ☰
      </button>
      {/* 左侧：日期时间 + 天气 */}
      <div
        className="topbarInfo"
        style={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <div className="badge">
          <span style={{ marginRight: 10, opacity: 0.85 }}>{dt.date}</span>
          <span style={{ fontWeight: 700 }}>{dt.time}</span>
        </div>

        <div className="badge">
          <CloudSun size={14} style={{ marginRight: 6 }} />
          <span style={{ marginRight: 10 }}>
            {temp === null ? "--" : `${temp}°C`}
          </span>
        </div>
      </div>

      {/* 右侧：保持原样 */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="badge">
          <Shield size={14} style={{ marginRight: 6 }} /> Secure
        </div>
        <div className="badge">
          <Bell size={14} style={{ marginRight: 6 }} /> Alerts
        </div>
      </div>
    </div>
  );
}
