import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Smartphone,
  ScanLine,
  ChartNoAxesCombined,
  Wallet,
  Check,
  Coffee,
  Scissors,
  Utensils,
  Flower2,
  ShoppingBag,
  Plus,
  Minus,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { LoyaltyCard } from "@/components/brand";
import { metadata } from "@/lib/demo-store";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Clienți care revin. Afaceri care cresc.",
      "Transformă fiecare vizită într-un motiv de a reveni cu cardurile digitale de fidelitate Retentio.",
    ),
  component: Home,
});
function Home() {
  const [faq, setFaq] = useState<number | null>(0);
  return (
    <main>
      <section className="hero page-width">
        <div className="hero-copy">
          <span className="pill">
            <span className="tiny-dot" /> FIDELIZARE, SIMPLIFICATĂ
          </span>
          <h1>
            Clienți care revin.
            <br />
            <span>Afaceri care</span>
            <br />
            <span>cresc.</span>
            <span className="heading-star">✳</span>
          </h1>
          <p>
            Transformă o simplă vizită într-o relație de durată.
            <br className="desktop-break" /> Carduri digitale de fidelitate, direct în telefonul
            <br className="desktop-break" /> clienților tăi. Fără aplicații. Fără complicații.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-dark">
              Începe cu Retentio <ArrowUpRight size={17} />
            </Link>
            <a href="#cum-functioneaza" className="btn btn-outline">
              Vezi cum funcționează <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-assurances">
            <span>
              <Check size={13} /> Fără carduri de plastic
            </span>
            <span>
              <Check size={13} /> Fără aplicație de instalat
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="visual-top-label">O experiență mică. Un impact mare.</div>
          <div className="float-note new-visit">
            <span className="float-icon">
              <Coffee size={20} />
            </span>
            <div>
              Încă o vizită. Încă un motiv.<span>+1 ștampilă adăugată</span>
            </div>
            <Check size={15} />
          </div>
          <div className="hero-card-wrapper">
            <LoyaltyCard />
            <div className="card-shadow" />
          </div>
          <div className="float-note reward-note">
            <span className="reward-symbol">✳</span>
            <div>
              Fidelitatea merită răsplătită.<span>Următoarea cafea, din partea casei.</span>
            </div>
          </div>
          <div className="wallet-compatibility">
            <Wallet size={16} />
            <span>Apple Wallet</span>
            <span className="wallet-divider" />
            <Wallet size={16} />
            <span>Google Wallet</span>
          </div>
          <span className="visual-plus plus-one">+</span>
          <span className="visual-plus plus-two">+</span>
        </div>
      </section>
      <section className="business-strip">
        <div className="page-width">
          <span>PENTRU AFACERI CU OAMENI ÎN CENTRU</span>
          <div className="business-types">
            <span>
              <Coffee />
              Cafenele
            </span>
            <span>
              <Utensils />
              Restaurante
            </span>
            <span>
              <Scissors />
              Saloane
            </span>
            <span>
              <Flower2 />
              Wellness & Spa
            </span>
            <span>
              <ShoppingBag />
              Retail
            </span>
          </div>
        </div>
      </section>
      <section className="section page-width" id="cum-functioneaza">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MAI PUȚINI PAȘI. MAI MULTE REVENIRI.</span>
            <h2>
              Loialitatea nu trebuie
              <br />
              să fie complicată.
            </h2>
          </div>
          <p>
            Tu creezi experiența. Noi facem ca
            <br />
            oamenii să se întoarcă pentru ea.
          </p>
        </div>
        <div className="steps-grid">
          {[
            {
              n: "01",
              icon: Smartphone,
              title: "Un card. Mereu la îndemână.",
              text: "Clientul scanează un cod QR și salvează cardul în Apple Wallet sau Google Wallet. Atât.",
            },
            {
              n: "02",
              icon: ScanLine,
              title: "O vizită. O ștampilă.",
              text: "Echipa ta scanează cardul și adaugă o ștampilă în câteva secunde. Simplu, rapid, sigur.",
            },
            {
              n: "03",
              icon: ChartNoAxesCombined,
              title: "Un motiv în plus să revină.",
              text: "O cafea din partea casei sau o reducere specială. Tu alegi recompensa. Ei aleg să revină.",
            },
          ].map((s) => (
            <article className="step-card" key={s.n}>
              <div className="step-top">
                <s.icon size={25} strokeWidth={1.4} />
                <span>{s.n}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="feature-section page-width">
        <div className="feature-copy">
          <span className="eyebrow">MAI MULT DECÂT UN CARD DIGITAL</span>
          <h2>
            Cunoaște-ți clienții.
            <br />
            Crește-ți afacerea.
          </h2>
          <p>
            Tot ce ai nevoie pentru relații mai bune cu clienții, într-un singur loc. Mai puține
            presupuneri. Mai multe decizii informate.
          </p>
          <div className="feature-list">
            <span>
              <ChartNoAxesCombined size={19} />
              Vezi cine revine și cine îți simte lipsa.
            </span>
            <span>
              <Coffee size={19} />
              Creează recompense care contează.
            </span>
            <span>
              <ShieldCheck size={19} />
              Oferă echipei acces simplu și controlat.
            </span>
          </div>
          <Link to="/business" className="text-link">
            Explorează dashboard-ul demo <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="analytics-preview">
          <div className="preview-top">
            <span>O privire asupra afacerii tale</span>
            <span>Ultimele 30 zile ↗</span>
          </div>
          <div className="preview-stats">
            <div>
              <span>Clienți care au revenit</span>
              <strong>
                68.4<span>%</span>
              </strong>
              <small>↗ 12.8% față de luna trecută</small>
            </div>
            <ChartNoAxesCombined size={24} />
          </div>
          <div className="mini-bars">
            {[32, 48, 40, 65, 50, 73, 61, 85, 76, 92, 84, 100].map((h, i) => (
              <div key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="chart-labels">
            <span>01 dec.</span>
            <span>15 dec.</span>
            <span>30 dec.</span>
          </div>
          <div className="analytics-caption">Date ilustrative. Posibilități reale.</div>
        </div>
      </section>
      <section className="faq-section page-width">
        <div>
          <span className="eyebrow">BINE DE ȘTIUT</span>
          <h2>
            Întrebări mici.
            <br />
            Răspunsuri clare.
          </h2>
          <Link to="/contact" className="text-link">
            Mai ai o întrebare? Hai să vorbim <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="faq-list">
          {[
            {
              q: "Clienții trebuie să instaleze o aplicație?",
              a: "Nu. Cardul se salvează în Apple Wallet sau Google Wallet, direct de pe telefon. Integrarea Wallet va fi disponibilă după conectarea serviciilor.",
            },
            {
              q: "Pot personaliza cardul și recompensele?",
              a: "Da. Afacerea ta alege numărul de ștampile, recompensa și identitatea vizuală a cardului.",
            },
            {
              q: "Cum adaugă echipa mea ștampile?",
              a: "Angajații deschid zona lor dedicată și scanează codul QR al clientului. În această versiune poți testa procesul cu un client demonstrativ.",
            },
            {
              q: "Este potrivit și pentru mai multe locații?",
              a: "Da. Planurile sunt gândite pentru afaceri de la o singură locație până la mai multe puncte de lucru.",
            },
          ].map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                {f.q}
                {faq === i ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {faq === i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
      <section className="cta-section page-width">
        <span className="eyebrow">URMĂTOAREA VIZITĂ ÎNCEPE AICI</span>
        <h2>Fă-le loc să revină.</h2>
        <p>Clienții tăi au deja un telefon. Dă-le un motiv în plus să-l folosească.</p>
        <Link to="/contact" className="btn btn-light">
          Hai să creștem împreună <ArrowUpRight size={17} />
        </Link>
        <span className="cta-star">✳</span>
      </section>
    </main>
  );
}
