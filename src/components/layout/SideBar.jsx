import { LayoutDashboard, Cpu, FileText, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

function NavItem({ to, icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => "navItem" + (isActive ? " active" : "")}
      onClick={onClick}
    >
      <span className="navIcon">{icon}</span>
      <span className="navLabel">{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ menuOpen, setMenuOpen }) {
  return (
    <div className={menuOpen ? "sidebar open" : "sidebar"}>
      <div className="brand">
        <div className="brandDot" />
        <div>
          <div style={{ fontWeight: 750, lineHeight: 1.1 }}>FieldMonitor</div>
          <div
            style={{
              color: "rgba(255,255,255,.55)",
              fontSize: 12,
              marginTop: 3,
            }}
          >
            Wizconn DTU
          </div>
        </div>
      </div>

      <div className="nav">
        <NavItem
          to="/"
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
        />
        <NavItem
          to="/devices"
          icon={<Cpu size={18} />}
          label="Devices & Sensors"
        />
        <NavItem to="/logs" icon={<FileText size={18} />} label="Logs" />
        <NavItem
          to="/settings"
          icon={<Settings size={18} />}
          label="Settings"
        />
      </div>
    </div>
  );
}
