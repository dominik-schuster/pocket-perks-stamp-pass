import { createFileRoute, Link } from "@tanstack/react-router";
import { Wallet, Info, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Brand, LoyaltyCard } from "@/components/brand";
import { useDemo, metadata } from "@/lib/demo-store";
export const Route = createFileRoute("/customer")({
  head: () =>
    metadata(
      "Cardul tău de fidelitate",
      "O vizită, o ștampilă, un motiv să revii. Cardul digital Retentio pentru Apple și Google Wallet.",
    ),
  component: Customer,
});
function Customer() {
  const { data } = useDemo();
  const [wallet, setWallet] = useState("");
  return (
    <main className="customer-page">
      <Link to="/">
        <Brand small />
      </Link>
      <h1>Locul tău. Cardul tău.</h1>
      <p>
        Un motiv în plus să treci pe la NOIR Coffee.
        <br />
        Fiecare vizită te aduce mai aproape de recompensa ta.
      </p>
      <LoyaltyCard stamps={data.stamps} target={data.promotions[0]?.target ?? 8} qr />
      <div className="wallet-buttons">
        <button className="btn btn-dark" onClick={() => setWallet("Apple Wallet")}>
          <Wallet size={16} />
          Apple Wallet
        </button>
        <button className="btn btn-dark" onClick={() => setWallet("Google Wallet")}>
          <Wallet size={16} />
          Google Wallet
        </button>
      </div>
      {wallet && (
        <div className="inline-message" role="status">
          Cardul nu a fost adăugat în {wallet}. Emiterea cardurilor Wallet nu este conectată încă.
        </div>
      )}
      <div className="demo-notice">
        <Info size={16} />
        Card demonstrativ · QR-ul identifică RT-001, nu un card real. Actualizează ștampilele din
        zona angajatului și revino aici.
      </div>
      <section className="panel">
        <span className="eyebrow">URMĂTOAREA TA RECOMPENSĂ</span>
        <h2 style={{ fontSize: 22 }}>{data.promotions[0]?.reward ?? "Nicio promoție activă"}</h2>
        <p className="body-copy" style={{ fontSize: 12 }}>
          {!data.promotions.length
            ? "Afacerea trebuie să creeze o promoție."
            : data.stamps >= (data.promotions[0]?.target ?? 8)
              ? "Ai strâns toate ștampilele! Cere echipei să folosească recompensa demo."
              : `Încă ${(data.promotions[0]?.target ?? 8) - data.stamps} ștampile și recompensa e a ta.`}
        </p>
        <div className="retention-row">
          <span>Vizite totale</span>
          <strong>{data.visits}</strong>
        </div>
      </section>
      <Link to="/staff" className="text-link">
        Testează adăugarea unei ștampile <ArrowUpRight size={15} />
      </Link>
    </main>
  );
}
