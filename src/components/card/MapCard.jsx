import { MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ✅ 自定义“红点 + 晕染”图标（不丑）
const redDotIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      width:14px;height:14px;border-radius:999px;
      background:rgba(255,59,48,.95);
      box-shadow:0 0 0 14px rgba(255,59,48,.25);
      border:2px solid rgba(255,255,255,.85);
    "></div>
  `,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export default function MapCard({ title, location, deviceId }) {
  const lat = location?.lat ?? -37.787;
  const lon = location?.lon ?? 175.279;

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub">
            Device: {deviceId} • ({lat.toFixed(4)}, {lon.toFixed(4)})
          </div>
        </div>
        <div className="badge">
          <MapPin size={14} style={{ marginRight: 6 }} />
          GPS
        </div>
      </div>

      {/* ✅ 交互地图（可拖动/缩放） */}
      <div
        style={{
          height: 220,
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,.08)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <MapContainer
          center={[lat, lon]}
          zoom={10}
          style={{ height: "100%", width: "100%" }}
          zoomControl={true}
          scrollWheelZoom={true}
        >
          {/* 方案A：普通地图（最稳定） */}
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {/* 如果你想更贴合暗色主题，用这个（有的网络可能不通）：
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution="&copy; OpenStreetMap contributors &copy; CARTO"
          />
          */}

          <Marker position={[lat, lon]} icon={redDotIcon}>
            <Popup>
              {deviceId}
              <br />
              {lat.toFixed(4)}, {lon.toFixed(4)}
            </Popup>
          </Marker>
        </MapContainer>

        {/* ✅ 给地图加一层暗色滤镜，让它融进你的 UI（可调） */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(10,14,18,.35), rgba(10,14,18,.15))",
          }}
        />
      </div>

      <div className="kv">
        <div className="item">
          <div className="label">Latitude</div>
          <div className="val">{lat}</div>
        </div>
        <div className="item">
          <div className="label">Longitude</div>
          <div className="val">{lon}</div>
        </div>
      </div>
    </div>
  );
}
