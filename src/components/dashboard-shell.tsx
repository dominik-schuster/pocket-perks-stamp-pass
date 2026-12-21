import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  Globe2,
  Settings2,
  ArrowUpRight,
  ChevronRight,
  Info,
  LogIn,
  ScanLine,
  Wallet,
  ArrowLeft,
} from "lucide-react";
import { Brand } from "./brand";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
export function DashboardShell({
  children,
  admin = false,
  tab = "overview",
}: {
  children: ReactNode;
  admin?: boolean;
  tab?: string;
}) {
  const [login, setLogin] = useState(false);
  const adminNav = [
    { tab: "overview", label: "Privire de ansamblu", icon: LayoutDashboard },
    { tab: "businesses", label: "Firme & conturi", icon: Building2 },
    { tab: "plans", label: "Planuri & prețuri", icon: CreditCard },
    { tab: "map", label: "Harta magazinelor", icon: Globe2 },
    { tab: "settings", label: "Pagini publice", icon: Settings2 },
  ];
  const businessNav = [
    { tab: "overview", label: "Privire de ansamblu", icon: LayoutDashboard },
    { tab: "customers", label: "Analytics clienți", icon: Users },
    { tab: "staff", label: "Echipa mea", icon: Building2 },
    { tab: "promotions", label: "Promoții & recompense", icon: CreditCard },
  ];
  const items = admin ? adminNav : businessNav;
  return (
    <div className="dashboard-layout">
      <aside className="dash-sidebar">
        <Link to="/">
          <Brand />
        </Link>
        <div>
          <p className="sidebar-label">{admin ? "ADMINISTRARE RETENTIO" : "NOIR COFFEE"}</p>
          <nav className="sidebar-links" aria-label="Dashboard">
            {items.map((item) => (
              <Link
                key={item.tab}
                to={admin ? "/admin" : "/business"}
                search={{ tab: item.tab }}
                className={tab === item.tab ? "selected" : ""}
              >
                <item.icon size={17} />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="sidebar-links">
          <p className="sidebar-label">EXPERIENȚA RETENTIO</p>
          <Link to="/staff">
            <ScanLine size={17} />
            Zona angajaților
          </Link>
          <Link to="/customer">
            <Wallet size={17} />
            Cardul clientului
          </Link>
          <Link to="/">
            <ArrowLeft size={17} />
            Înapoi pe site
          </Link>
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <span className="avatar">{admin ? "RT" : "NC"}</span>
            <div>
              <strong>{admin ? "Echipa Retentio" : "NOIR Coffee"}</strong>
              <small>Mod demonstrativ</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="dash-main">
        <header className="dash-topbar">
          <span>
            Retentio <ChevronRight size={11} style={{ display: "inline", margin: "0 8px" }} />
            {admin ? "Administrare" : "Dashboard afacere"}
          </span>
          <Link to="/" className="mobile-dash-brand">
            <Brand small />
          </Link>
          <div className="dash-role-links">
            <Link to={admin ? "/business" : "/admin"}>
              {admin ? "Dashboard firmă" : "Admin Retentio"} ↗
            </Link>
            <Link to="/staff">Angajat ↗</Link>
            <Link to="/customer">Client ↗</Link>
            <button onClick={() => setLogin(true)} aria-label="Autentificare">
              <LogIn size={15} />
            </button>
          </div>
        </header>
        <div style={{ marginTop: 24 }} className="demo-notice">
          <Info size={16} />
          <span>
            Demo interactiv · datele sunt păstrate doar în acest browser. Nu sunt conturi reale.
            Autentificarea, verificarea dispozitivului și serviciile externe nu sunt conectate.
          </span>
        </div>
        {children}
        <Dialog open={login} onOpenChange={setLogin}>
          <DialogContent>
            <DialogTitle>Autentificare {admin ? "Retentio" : "firmă"}</DialogTitle>
            <DialogDescription>
              Previzualizare. Accesul securizat prin email și parolă nu este conectat încă.
            </DialogDescription>
            <label className="field">
              Email
              <input type="email" placeholder="nume@firma.ro" />
            </label>
            <label className="field">
              Parolă
              <input type="password" placeholder="Parola contului" />
            </label>
            <button className="btn btn-dark" disabled>
              Autentificare indisponibilă în demo
            </button>
            <button className="btn btn-outline" onClick={() => setLogin(false)}>
              Continuă explorarea demo <ArrowUpRight size={15} />
            </button>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
export function Metric({
  label,
  value,
  note,
  icon: Icon,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Users;
}) {
  return (
    <div className="metric">
      <div className="metric-label">
        {label}
        <Icon size={17} />
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
export function DashTabs({
  admin = false,
  tab,
  items,
}: {
  admin?: boolean;
  tab: string;
  items: { id: string; label: string }[];
}) {
  return (
    <nav className="dashboard-tabs" aria-label="Secțiuni dashboard">
      {items.map((item) => (
        <Link
          to={admin ? "/admin" : "/business"}
          search={{ tab: item.id }}
          key={item.id}
          className={tab === item.id ? "selected" : ""}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
