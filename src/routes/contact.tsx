import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Info, Coffee } from "lucide-react";
import { metadata } from "@/lib/demo-store";
export const Route = createFileRoute("/contact")({
  head: () =>
    metadata(
      "Hai să vorbim",
      "Descoperă cum poate Retentio să aducă mai mulți clienți înapoi la afacerea ta.",
    ),
  component: Contact,
});
function Contact() {
  const [message, setMessage] = useState(false);
  return (
    <main className="page-width">
      <div className="page-intro">
        <span className="pill">O CONVERSAȚIE BUNĂ E UN ÎNCEPUT BUN</span>
        <h1>
          Afacerea ta.
          <br />
          Următorul ei capitol.
        </h1>
        <p>Spune-ne ce construiești. Hai să vedem cum îți putem aduce clienții înapoi.</p>
      </div>
      <div className="contact-grid">
        <section>
          <Coffee size={30} strokeWidth={1.3} />
          <h2>
            Ne cunoaștem
            <br />
            la o cafea?
          </h2>
          <p className="body-copy">
            Fie că ai o cafenea, un restaurant sau o altă afacere, ne-ar plăcea să aflăm povestea
            ta.
          </p>
          <div className="contact-detail">
            <span className="eyebrow">CONTACT RETENTIO</span>
            <p>
              Adresa de email și datele oficiale de contact vor fi afișate după ce sunt furnizate.
            </p>
          </div>
        </section>
        <form
          className="form-panel"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(true);
          }}
        >
          <div className="demo-notice">
            <Info size={16} />
            Formular demonstrativ. Mesajele nu sunt trimise sau salvate.
          </div>
          <div className="field-row">
            <label className="field">
              Numele tău
              <input required placeholder="Cum te numești?" autoComplete="name" />
            </label>
            <label className="field">
              Email
              <input type="email" required placeholder="nume@firma.ro" autoComplete="email" />
            </label>
          </div>
          <label className="field">
            Numele afacerii
            <input required placeholder="Afacerea ta" autoComplete="organization" />
          </label>
          <label className="field">
            Cu ce te putem ajuta?
            <textarea required placeholder="Povestește-ne pe scurt despre afacerea ta..." />
          </label>
          <button className="btn btn-dark" type="submit">
            Previzualizează solicitarea <ArrowUpRight size={16} />
          </button>
          {message && (
            <div className="inline-message" role="status">
              Formularul este completat corect. Nu am trimis mesajul: serviciul de contact nu este
              conectat încă.
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
