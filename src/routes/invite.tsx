import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShieldCheck, Info, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { metadata, useDemo, invitationStatus } from "@/lib/demo-store";
export const Route = createFileRoute("/invite")({
  validateSearch: (search: Record<string, unknown>): { token?: string } => ({
    ...(typeof search["token"] === "string" ? { token: search["token"] } : {}),
  }),
  head: () =>
    metadata(
      "Invitație angajat",
      "Previzualizare invitație angajat Retentio, cu expirare și avertisment pentru browsere integrate.",
    ),
  component: Invite,
});
function Invite() {
  const { data, setData, ready } = useDemo();
  const { token } = Route.useSearch();
  const [embedded, setEmbedded] = useState(false);
  const [now, setNow] = useState(0);
  const [activated, setActivated] = useState(false);
  useEffect(() => {
    setEmbedded(/Instagram|FBAN|FBAV|WhatsApp|Line\/|Twitter/i.test(navigator.userAgent));
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const invite = data.staff.find((s) => s.id === token);
  const status = invite ? invitationStatus(invite, now) : "missing";
  return (
    <main className="staff-main">
      <Link to="/">
        <Brand small />
      </Link>
      <div style={{ marginTop: 45, marginBottom: 20 }}>
        <ShieldCheck size={40} strokeWidth={1.3} />
      </div>
      <h1>Un loc în echipă.</h1>
      <p>Activarea invitației demonstrative Retentio.</p>
      {embedded ? (
        <div className="panel">
          <h2 style={{ fontSize: 24 }}>Deschide în browserul telefonului</h2>
          <p className="body-copy">
            Browserul din WhatsApp, Instagram sau altă aplicație nu este potrivit pentru activare.
            Din meniul aplicației alege „Deschide în browser”, apoi folosește Safari sau Chrome.
          </p>
          <div className="demo-notice" style={{ marginTop: 20 }}>
            <Info size={16} />
            Activarea este blocată în browserul integrat.
          </div>
        </div>
      ) : (
        <section className="panel">
          {!ready || !now ? (
            <p>Se verifică invitația demo...</p>
          ) : activated ? (
            <>
              <h2 style={{ fontSize: 24 }}>Invitație activată în demo</h2>
              <p className="body-copy">
                Nu a fost înregistrat sau verificat un dispozitiv. Poți explora acum zona
                angajatului.
              </p>
              <Link to="/staff" className="btn btn-dark" style={{ marginTop: 24 }}>
                Explorează zona demo <ArrowUpRight size={15} />
              </Link>
            </>
          ) : status === "active" ? (
            <>
              <h2 style={{ fontSize: 24 }}>Bun venit, {invite?.name}.</h2>
              <p className="body-copy">
                Rol: {invite?.role} · Invitația expiră la{" "}
                {new Date(invite?.expiresAt ?? 0).toLocaleString("ro-RO")}.
              </p>
              <div className="demo-notice" style={{ marginTop: 20 }}>
                <Info size={16} />
                Activarea este simulată doar în acest browser. Nu oferă acces securizat și nu
                creează o amprentă HWID.
              </div>
              <button
                className="btn btn-dark"
                onClick={() => {
                  if (!invite || invitationStatus(invite, Date.now()) !== "active") return;
                  setData((d) => ({
                    ...d,
                    staff: d.staff.map((s) => (s.id === invite.id ? { ...s, used: true } : s)),
                  }));
                  setActivated(true);
                }}
              >
                Activează invitația demo <ArrowUpRight size={15} />
              </button>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: 24 }}>
                {status === "used"
                  ? "Invitația a fost deja folosită"
                  : status === "expired"
                    ? "Invitația a expirat"
                    : "Invitație indisponibilă"}
              </h2>
              <p className="body-copy">
                {status === "missing"
                  ? "Linkurile demo funcționează doar în browserul în care au fost create."
                  : "Cere patronului o nouă invitație demonstrativă."}
              </p>
              <Link
                to="/business"
                search={{ tab: "staff" }}
                className="btn btn-outline"
                style={{ marginTop: 20 }}
              >
                Înapoi la echipă <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </section>
      )}
      <p className="dialog-note">
        Pentru acces real de pe un singur dispozitiv este necesară înregistrarea securizată. Un
        browser web nu oferă un HWID hardware de încredere.
      </p>
    </main>
  );
}
