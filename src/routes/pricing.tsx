import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { CheckItem } from "@/components/brand";
import { metadata, useDemo } from "@/lib/demo-store";
export const Route = createFileRoute("/pricing")({
  head: () =>
    metadata(
      "Prețuri simple, relații durabile",
      "Alege planul Retentio potrivit pentru afacerea ta. Carduri digitale, recompense și analytics.",
    ),
  component: Pricing,
});
function Pricing() {
  const { data } = useDemo();
  const [annual, setAnnual] = useState(false);
  return (
    <main className="page-width">
      <div className="page-intro">
        <span className="pill">INVESTEȘTE ÎN URMĂTOAREA VIZITĂ</span>
        <h1>
          Un plan pentru
          <br />
          fiecare etapă.
        </h1>
        <p>De la prima cafenea la următoarea locație. Fidelizarea crește odată cu afacerea ta.</p>
      </div>
      <div className="billing-switch">
        <button className={!annual ? "selected" : ""} onClick={() => setAnnual(false)}>
          Lunar
        </button>
        <button className={annual ? "selected" : ""} onClick={() => setAnnual(true)}>
          Anual
        </button>
      </div>
      <div className="demo-notice">
        <Info size={16} />
        Planuri și prețuri demonstrative, editabile din administrarea Retentio. Nu se efectuează
        plăți. Planul anual afișează totalul pentru 12 luni, fără reducere.
      </div>
      <div className="pricing-grid">
        {data.plans.map((plan, i) => (
          <article className={`pricing-card ${i === 1 ? "featured" : ""}`} key={plan.name}>
            {i === 1 && <span className="popular-badge">CEL MAI ALES</span>}
            <h2>{plan.name}</h2>
            <p className="plan-description">
              {i === 0
                ? "Primul pas spre clienți fideli."
                : i === 1
                  ? "Pentru afaceri care vor mai mult."
                  : "Mai multe locații. Aceeași conexiune."}
            </p>
            <div className="price">
              €{annual ? plan.price * 12 : plan.price}
              <span> / {annual ? "an" : "lună"}</span>
            </div>
            <p className="price-note">Preț orientativ · facturare {annual ? "anuală" : "lunară"}</p>
            <Link to="/contact" className={`btn ${i === 1 ? "btn-dark" : "btn-outline"}`}>
              Alege {plan.name} <ArrowUpRight size={16} />
            </Link>
            <div className="plan-features">
              <CheckItem>{plan.employees} conturi pentru angajați</CheckItem>
              <CheckItem>
                {plan.promotions} {plan.promotions === 1 ? "promoție activă" : "promoții active"}
              </CheckItem>
              {plan.features.map((f) => (
                <CheckItem key={f}>{f}</CheckItem>
              ))}
            </div>
          </article>
        ))}
      </div>
      <section className="cta-section">
        <span className="eyebrow">AI NEVOI DE CEVA DIFERIT?</span>
        <h2>Hai să găsim formula ta.</h2>
        <p>Povestește-ne despre afacerea ta și despre clienții pe care vrei să-i aduci înapoi.</p>
        <Link to="/contact" className="btn btn-light">
          Discută cu noi <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
