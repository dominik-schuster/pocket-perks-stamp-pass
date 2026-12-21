import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X, ArrowRight } from "lucide-react";
import { Brand } from "./brand";
import { useDemo } from "@/lib/demo-store";
export function SiteHeader() {
  const { data } = useDemo();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (["/admin", "/business", "/staff", "/customer", "/invite"].includes(path)) return null;
  return (
    <header className="site-header">
      <Link to="/" aria-label="Retentio, pagina principală">
        <Brand />
      </Link>
      <nav className={open ? "public-nav open" : "public-nav"} aria-label="Navigare principală">
        <Link to="/" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
          Acasă
        </Link>
        {data.showPricing && (
          <Link to="/pricing" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
            Prețuri
          </Link>
        )}
        {data.showAbout && (
          <Link to="/about" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
            Despre noi
          </Link>
        )}
        {data.showContact && (
          <Link to="/contact" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
            Contact
          </Link>
        )}
      </nav>
      <div className="header-actions">
        <Link to="/business" className="login-link">
          Intră în cont <ArrowUpRight size={15} />
        </Link>
        <Link to="/contact" className="btn btn-dark btn-small">
          Hai să vorbim <ArrowUpRight size={15} />
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function SiteFooter() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (["/admin", "/business", "/staff", "/customer", "/invite"].includes(path)) return null;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Brand />
          <p>
            O vizită. O conexiune.
            <br />
            Un motiv să revină.
          </p>
        </div>
        <div>
          <span className="eyebrow">PLATFORMA</span>
          <Link to="/pricing">Prețuri</Link>
          <Link to="/business">Pentru afacerea ta</Link>
          <Link to="/staff">Zona angajaților</Link>
          <Link to="/customer">Cardul clientului</Link>
        </div>
        <div>
          <span className="eyebrow">RETENTIO</span>
          <Link to="/about">Despre noi & Impressum</Link>
          <Link to="/contact">
            Contact <ArrowRight size={13} />
          </Link>
          <Link to="/admin">Administrare Retentio</Link>
        </div>
        <div className="footer-note">
          Mai puțin plastic.
          <br />
          Mai multe conexiuni.<span>Fidelizare, în era digitală.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Retentio. Toate drepturile rezervate.</span>
        <span>Made for lasting connections. ↗</span>
      </div>
    </footer>
  );
}
