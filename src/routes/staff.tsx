import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ScanLine, ArrowUpRight, Plus, Gift, Info, ArrowLeft, Check } from "lucide-react";
import { Brand } from "@/components/brand";
import { useDemo, addStamp, redeemReward, metadata } from "@/lib/demo-store";
import { toast } from "sonner";
export const Route = createFileRoute("/staff")({
  head: () =>
    metadata(
      "Zona angajatului",
      "Testează scanarea demonstrativă și adăugarea ștampilelor pe un card de fidelitate Retentio.",
    ),
  component: Staff,
});
function Staff() {
  const { data, setData, ready } = useDemo();
  const [scanned, setScanned] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const target = data.promotions[0]?.target ?? 8;
  return (
    <main className="staff-main">
      <div className="staff-brand">
        <Link to="/">
          <Brand small />
        </Link>
        <span className="badge">NOIR Coffee · Angajat demo</span>
      </div>
      <h1>O vizită. Un pas mai aproape.</h1>
      <p>Scanează cardul clientului și răsplătește fiecare revenire.</p>
      <div className="demo-notice">
        <Info size={16} />
        Zonă demonstrativă. Camera, contul angajatului și verificarea dispozitivului nu sunt
        conectate. Nu se acordă puncte reale.
      </div>
      {!scanned ? (
        <section className="scan-box">
          <div className="scan-icon">
            <ScanLine size={48} strokeWidth={1.3} />
          </div>
          <h2>Scanează cardul clientului</h2>
          <p>
            În versiunea conectată, camera va citi codul QR din Wallet.
            <br />
            Acum poți testa cu clientul demonstrativ RT-001.
          </p>
          <button
            className="btn btn-dark"
            disabled={!ready || !data.promotions.length}
            onClick={() => setScanned(true)}
          >
            Simulează scanarea RT-001 <ScanLine size={17} />
          </button>
          <p style={{ marginTop: 25, marginBottom: 12 }}>sau introdu identificatorul demo</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (code.trim().toUpperCase() === "RT-001") {
                setScanned(true);
                setError(false);
              } else setError(true);
            }}
          >
            <label className="field">
              Cod card
              <input
                aria-label="Cod card"
                value={code}
                placeholder="RT-001"
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
            <button className="btn btn-outline" disabled={!data.promotions.length}>
              Caută cardul demo <ArrowUpRight size={15} />
            </button>
          </form>
          {error && (
            <p className="inline-message" role="alert">
              Card necunoscut. În demo este disponibil doar RT-001.
            </p>
          )}
          {!data.promotions.length && (
            <p className="inline-message">Creează mai întâi o promoție în dashboard-ul firmei.</p>
          )}
        </section>
      ) : (
        <section className="panel">
          <div className="customer-data">
            <div>
              <h2>Client RT-001</h2>
              <p>NOIR Coffee · {data.visits} vizite în total</p>
            </div>
            <span className="badge">
              <Check size={12} />
              Card demo găsit
            </span>
          </div>
          <div className="stamp-summary">
            <strong>
              {data.stamps}
              <span> / {target}</span>
            </strong>
            <p>ștampile pe card · {data.promotions[0]?.reward ?? "Nicio promoție"}</p>
            <div className="stamp-grid" style={{ maxWidth: 300, margin: "auto" }}>
              {Array.from({ length: target }, (_, i) => (
                <span
                  key={i}
                  className="stamp"
                  style={{
                    background: i < data.stamps ? "var(--foreground)" : "var(--secondary)",
                    color:
                      i < data.stamps ? "var(--primary-foreground)" : "var(--muted-foreground)",
                    borderColor: "var(--border)",
                  }}
                >
                  {i < data.stamps ? <Check size={20} /> : i + 1}
                </span>
              ))}
            </div>
            <button
              className="btn btn-dark"
              disabled={data.stamps >= target || !data.promotions.length}
              onClick={() => {
                setData(addStamp);
                toast.success("O ștampilă demo a fost adăugată.");
              }}
            >
              <Plus size={17} />
              Adaugă o ștampilă demo
            </button>
            {data.stamps >= target && (
              <>
                <div className="inline-message">
                  Recompensă disponibilă: {data.promotions[0]?.reward}. Confirmă doar după ce
                  recompensa a fost oferită.
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setData(redeemReward);
                    toast.success(
                      "Recompensa demo a fost folosită. Cardul pornește din nou de la zero.",
                    );
                  }}
                >
                  <Gift size={17} />
                  Folosește recompensa demo
                </button>
              </>
            )}
            <button
              className="btn btn-outline"
              onClick={() => setScanned(false)}
              style={{ marginTop: 15 }}
            >
              Înapoi la scanare <ScanLine size={15} />
            </button>
          </div>
        </section>
      )}
      <Link
        to="/business"
        search={{ tab: "staff" }}
        className="text-link"
        style={{ marginTop: 25 }}
      >
        <ArrowLeft size={14} />
        Înapoi la dashboard-ul firmei
      </Link>
    </main>
  );
}
