import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Info } from "lucide-react";
import { metadata } from "@/lib/demo-store";
export const Route = createFileRoute("/about")({
  head: () =>
    metadata(
      "Despre noi & Impressum",
      "Retentio aduce afacerile și clienții mai aproape prin fidelizare digitală simplă.",
    ),
  component: About,
});
function About() {
  return (
    <main className="page-width">
      <div className="page-intro">
        <span className="pill">MADE FOR LASTING CONNECTIONS</span>
        <h1>
          Credem în puterea
          <br />
          unei noi vizite.
        </h1>
        <p>În spatele fiecărui client fidel există o experiență care merită repetată.</p>
      </div>
      <div className="about-content">
        <section>
          <h2>
            Mai mult decât puncte.
            <br />
            Relații care contează.
          </h2>
          <p className="body-copy">
            Retentio este o platformă de carduri digitale de fidelitate pentru afaceri care pun
            oamenii în centru. De la cafeaua de dimineață până la locul preferat pentru cină,
            fiecare vizită poate deveni începutul unei relații.
          </p>
          <p className="body-copy">
            Ne propunem să simplificăm fidelizarea: un card în telefon, ștampile adăugate rapid și
            recompense alese de afacerea ta. Fără plastic și fără o aplicație în plus.
          </p>
          <p className="body-copy">
            Viziunea noastră este simplă: să oferim afacerilor instrumentele potrivite pentru a
            transforma clienții de azi în obișnuiții de mâine.
          </p>
          <Link to="/contact" className="text-link" style={{ marginTop: 25 }}>
            Hai să ne cunoaștem <ArrowUpRight size={16} />
          </Link>
        </section>
        <section className="legal-panel">
          <h3>Impressum</h3>
          <div className="demo-notice">
            <Info size={16} />
            Informațiile juridice nu sunt încă furnizate. Această secțiune nu reprezintă un
            Impressum complet.
          </div>
          <dl>
            <dt>Denumire comercială</dt>
            <dd>Retentio</dd>
            <dt>Entitate juridică & reprezentant legal</dt>
            <dd>De completat înainte de publicare.</dd>
            <dt>Sediu, număr de înregistrare & cod fiscal</dt>
            <dd>De completat înainte de publicare.</dd>
            <dt>Date de contact oficiale</dt>
            <dd>De completat înainte de publicare.</dd>
          </dl>
        </section>
      </div>
    </main>
  );
}
