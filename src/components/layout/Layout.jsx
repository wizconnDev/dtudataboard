import Sidebar from "./SideBar";
import TopBar from "./TopBar";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchWeather } from "../../services/api";

export default function Layout() {
  const [weather, setWeather] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let alive = true;

    async function load() {
      const w = await fetchWeather(-37.787, 175.279);
      if (!alive) return;
      setWeather(w);
    }

    load();
    const id = setInterval(load, 3000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="appShell">
      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <div className="main">
        <TopBar
          weather={weather}
          onMenuClick={() => {
            console.log("open menu");
            setMenuOpen(true);
          }}
        />
        <Outlet />
      </div>
    </div>
  );
}
