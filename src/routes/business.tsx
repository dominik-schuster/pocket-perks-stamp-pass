import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Users,
  Repeat2,
  Coffee,
  Gift,
  Plus,
  ArrowUpRight,
  Copy,
  Trash2,
  Clock3,
  Pencil,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { DashboardShell, DashTabs, Metric } from "@/components/dashboard-shell";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  metadata,
  useDemo,
  invitationStatus,
  canInviteStaff,
  canCreatePromotion,
  type Staff,
  type Promotion,
} from "@/lib/demo-store";
export const Route = createFileRoute("/business")({
  validateSearch: (search: Record<string, unknown>): { tab?: string; group?: string } => ({
    ...(typeof search["tab"] === "string" ? { tab: search["tab"] } : {}),
    ...(typeof search["group"] === "string" ? { group: search["group"] } : {}),
  }),
  head: () =>
    metadata(
      "Dashboard afacere",
      "Gestionează echipa, promoțiile și relațiile cu clienții în dashboard-ul demonstrativ Retentio.",
    ),
  component: BusinessDashboard,
});
const tabs = [
  { id: "overview", label: "Privire de ansamblu" },
  { id: "customers", label: "Analytics clienți" },
  { id: "staff", label: "Echipa mea" },
  { id: "promotions", label: "Promoții & recompense" },
];
const customers = [
  { id: "RT-001", visits: 12, stamps: 5, last: "Astăzi", group: "returning" },
  { id: "RT-002", visits: 9, stamps: 3, last: "Acum 2 zile", group: "returning" },
  { id: "RT-003", visits: 1, stamps: 1, last: "Astăzi", group: "new" },
  { id: "RT-004", visits: 6, stamps: 4, last: "Acum 42 zile", group: "inactive" },
  { id: "RT-005", visits: 1, stamps: 1, last: "Ieri", group: "new" },
  { id: "RT-006", visits: 15, stamps: 2, last: "Acum 38 zile", group: "inactive" },
];
function BusinessDashboard() {
  const { data, setData, ready } = useDemo();
  const search = Route.useSearch();
  const tab = tabs.some((t) => t.id === search.tab) ? (search.tab ?? "overview") : "overview";
  const [staffOpen, setStaffOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Barista");
  const [invite, setInvite] = useState<Staff | null>(null);
  const [origin, setOrigin] = useState("");
  const [now, setNow] = useState(0);
  const [promotion, setPromotion] = useState<Promotion | null>(null);
  const [deletePromo, setDeletePromo] = useState<Promotion | null>(null);
  useEffect(() => {
    setOrigin(window.location.origin);
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const business = data.businesses.find((b) => b.id === "1");
  const inviteUrl = invite ? `${origin}/invite?token=${encodeURIComponent(invite.id)}` : "";
  const group = search.group ?? "all";
  const filtered = customers.filter((c) => group === "all" || c.group === group);
  const newPromotion = () => setPromotion({ id: "", name: "", target: 8, reward: "" });
  return (
    <DashboardShell tab={tab}>
      <div className="dash-heading">
        <div>
          <h1>
            {tab === "overview"
              ? `Bun venit, ${business?.name ?? "NOIR Coffee"}.`
              : tabs.find((t) => t.id === tab)?.label}
          </h1>
          <p>
            {tab === "overview"
              ? "Fiecare vizită spune o poveste. Iată ce se întâmplă în afacerea ta."
              : `${business?.name ?? "Afacere indisponibilă"} · Plan ${business?.plan ?? "—"} · Date demonstrative`}
          </p>
        </div>
        {tab === "staff" ? (
          <button
            className="btn btn-dark btn-small"
            disabled={!ready || !canInviteStaff(data, now)}
            onClick={() => setStaffOpen(true)}
          >
            <Plus size={15} />
            Invită un angajat
          </button>
        ) : (
          <button
            className="btn btn-dark btn-small"
            disabled={!ready || !canCreatePromotion(data)}
            onClick={newPromotion}
          >
            <Plus size={15} />
            Creează promoție
          </button>
        )}
      </div>
      <div className="metrics">
        <Metric
          label="Clienți în ultimele 30 zile"
          value="248"
          note="↗ 18.2% · date ilustrative"
          icon={Users}
        />
        <Metric
          label="Rată de revenire"
          value="68.4%"
          note="↗ 12.8% · date ilustrative"
          icon={Repeat2}
        />
        <Metric
          label="Vizite client demo"
          value={String(data.visits)}
          note="Se actualizează din zona angajatului"
          icon={Coffee}
        />
        <Metric
          label="Recompense demo"
          value={String(data.rewards)}
          note="Recompense folosite de RT-001"
          icon={Gift}
        />
      </div>
      <DashTabs tab={tab} items={tabs} />
      {tab === "overview" && (
        <>
          <div className="dash-two-col">
            <section className="panel">
              <div className="panel-heading">
                <h2>Clienți care revin</h2>
                <span>Ultimele 30 zile · exemplu</span>
              </div>
              <div style={{ fontSize: 35, letterSpacing: -1 }}>
                170{" "}
                <span style={{ fontSize: 12, color: "var(--muted-foreground)", letterSpacing: 0 }}>
                  din 248 clienți
                </span>
              </div>
              <div className="dashboard-chart">
                <div className="mini-bars">
                  {[33, 45, 41, 55, 63, 48, 65, 73, 64, 84, 77, 100].map((n, i) => (
                    <div style={{ height: `${n}%` }} key={i} />
                  ))}
                </div>
                <div className="chart-labels">
                  <span>01 dec.</span>
                  <span>15 dec.</span>
                  <span>30 dec.</span>
                </div>
              </div>
              <p className="dialog-note">
                Grafic ilustrativ, fără legătură cu activitatea unei firme reale.
              </p>
            </section>
            <section className="panel">
              <div className="panel-heading">
                <h2>Oamenii din spatele vizitelor</h2>
              </div>
              <div className="retention-row">
                <span>
                  Clienți care au revenit<small>Au vizitat afacerea de mai multe ori</small>
                </span>
                <strong>170</strong>
              </div>
              <div className="retention-row">
                <span>
                  Clienți noi<small>Prima lor vizită în ultima lună</small>
                </span>
                <strong>78</strong>
              </div>
              <div className="retention-row">
                <span>
                  Clienți care îți simt lipsa<small>Fără vizită de peste 30 zile</small>
                </span>
                <strong>32</strong>
              </div>
              <Link
                to="/business"
                search={{ tab: "customers" }}
                className="text-link"
                style={{ marginTop: 22 }}
              >
                Vezi clienții demo <ArrowUpRight size={14} />
              </Link>
            </section>
          </div>
          <section className="panel">
            <div className="panel-heading">
              <h2>Recompensa care îi aduce înapoi</h2>
              <Link to="/business" search={{ tab: "promotions" }} className="text-link">
                Gestionează promoțiile <ArrowUpRight size={13} />
              </Link>
            </div>
            {data.promotions[0] ? (
              <div className="retention-row">
                <span>
                  {data.promotions[0].name}
                  <small>
                    {data.promotions[0].target} ștampile → {data.promotions[0].reward}
                  </small>
                </span>
                <span className="badge">Activă în demo</span>
              </div>
            ) : (
              <div className="empty-state">Creează prima promoție pentru a testa recompensa.</div>
            )}
          </section>
        </>
      )}
      {tab === "customers" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Comunitatea ta · 6 clienți de exemplu</h2>
            <span>Identificatori anonimi, fără date personale reale</span>
          </div>
          <div className="dashboard-tabs">
            {[
              { id: "all", label: "Toți clienții" },
              { id: "returning", label: "Au revenit" },
              { id: "new", label: "Clienți noi" },
              { id: "inactive", label: "Absenți >30 zile" },
            ].map((g) => (
              <Link
                key={g.id}
                to="/business"
                search={{ tab: "customers", group: g.id }}
                className={group === g.id ? "selected" : ""}
              >
                {g.label}
              </Link>
            ))}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>VIZITE</th>
                  <th>ȘTAMPILE</th>
                  <th>ULTIMA VIZITĂ</th>
                  <th>SEGMENT</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.id === "RT-001" ? data.visits : c.visits}</td>
                    <td>{c.id === "RT-001" ? data.stamps : c.stamps}</td>
                    <td>{c.last}</td>
                    <td>
                      <span className="badge">
                        {c.group === "returning"
                          ? "Recurent"
                          : c.group === "new"
                            ? "Nou"
                            : "Inactiv"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dialog-note">
            Doar RT-001 este conectat la fluxul de ștampile demonstrativ. Restul rândurilor sunt
            exemple ilustrative.
          </p>
        </section>
      )}
      {tab === "staff" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Echipa {business?.name ?? "NOIR Coffee"}</h2>
            <span>
              {data.staff.filter((s) => invitationStatus(s, now) !== "expired").length} /{" "}
              {business?.employees ?? 0} sloturi utilizate
            </span>
          </div>
          <div className="demo-notice">
            <Clock3 size={16} />
            Invitațiile demo sunt valabile 24 ore și se folosesc o singură dată în acest browser.
            QR-ul nu înregistrează un dispozitiv securizat.
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ANGAJAT</th>
                  <th>ROL</th>
                  <th>STARE</th>
                  <th>INVITAȚIE</th>
                  <th>ACȚIUNI</th>
                </tr>
              </thead>
              <tbody>
                {data.staff.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.role}</td>
                    <td>
                      <span className="badge">
                        {invitationStatus(s, now) === "used"
                          ? "Activ · demo"
                          : invitationStatus(s, now) === "expired"
                            ? "Expirată"
                            : "În așteptare"}
                      </span>
                    </td>
                    <td>
                      {s.used ? "Activată în demo" : new Date(s.expiresAt).toLocaleString("ro-RO")}
                    </td>
                    <td>
                      {!s.used && invitationStatus(s, now) === "active" && (
                        <button
                          className="icon-button"
                          aria-label={`Vezi invitația pentru ${s.name}`}
                          onClick={() => setInvite(s)}
                        >
                          <ArrowUpRight size={14} />
                        </button>
                      )}
                      <button
                        className="icon-button"
                        aria-label={`Elimină ${s.name}`}
                        onClick={() => {
                          setData((d) => ({ ...d, staff: d.staff.filter((x) => x.id !== s.id) }));
                          toast.success("Angajatul demo a fost eliminat.");
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!canInviteStaff(data, now) && (
            <p className="dialog-note">
              Limita de angajați a fost atinsă. Sloturile se modifică din administrarea Retentio.
            </p>
          )}
        </section>
      )}
      {tab === "promotions" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Recompense, pe gustul clienților</h2>
            <span>
              {data.promotions.length} / {business?.promotions ?? 0} promoții
            </span>
          </div>
          <p className="dialog-note">
            Prima promoție din listă este asociată cardului demonstrativ RT-001.
          </p>
          <div className="promotion-grid">
            {data.promotions.map((p, i) => (
              <article className="promotion-card" key={p.id}>
                <span className="badge">
                  <Gift size={13} />
                  {i === 0 ? "Card RT-001" : "Promoție demo"}
                </span>
                <h3>{p.name}</h3>
                <p>
                  {p.target} ștampile → {p.reward}
                </p>
                <button
                  className="btn btn-outline btn-small"
                  onClick={() => setPromotion({ ...p })}
                >
                  <Pencil size={13} />
                  Modifică
                </button>
                <button
                  className="icon-button"
                  aria-label={`Șterge promoția ${p.name}`}
                  style={{ marginLeft: 10 }}
                  onClick={() => setDeletePromo(p)}
                >
                  <Trash2 size={14} />
                </button>
              </article>
            ))}
          </div>
          {!data.promotions.length && (
            <div className="empty-state">
              Nicio promoție. Creează o recompensă pentru clienții tăi.
            </div>
          )}
          {!canCreatePromotion(data) && (
            <p className="dialog-note">
              Limita de promoții a fost atinsă. Mai multe sloturi pot fi alocate de Retentio.
            </p>
          )}
        </section>
      )}
      <Dialog open={staffOpen} onOpenChange={setStaffOpen}>
        <DialogContent>
          <DialogTitle>Invită un angajat</DialogTitle>
          <DialogDescription>
            Generează un link și un QR demonstrativ. Expiră după 24 ore.
          </DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!canInviteStaff(data, Date.now())) {
                toast.error("Limita de sloturi a fost atinsă.");
                return;
              }
              const s = {
                id: crypto.randomUUID(),
                name,
                role,
                expiresAt: Date.now() + 24 * 60 * 60 * 1000,
                used: false,
              };
              setData((d) => ({ ...d, staff: [...d.staff, s] }));
              setStaffOpen(false);
              setName("");
              setInvite(s);
            }}
          >
            <label className="field">
              Nume angajat
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Numele angajatului demo"
              />
            </label>
            <label className="field">
              Rol
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger aria-label="Rol angajat">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Barista", "Chelner", "Recepție"].map((r) => (
                    <SelectItem value={r} key={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <button className="btn btn-dark">
              Generează invitația demo <ArrowUpRight size={15} />
            </button>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog
        open={invite !== null}
        onOpenChange={(open) => {
          if (!open) setInvite(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Invitație pentru {invite?.name}</DialogTitle>
          <DialogDescription>
            Link demonstrativ valabil în același browser. Fără livrare sau verificare securizată pe
            alt telefon.
          </DialogDescription>
          <div className="qr-center">{inviteUrl && <QRCodeSVG value={inviteUrl} size={155} />}</div>
          <div className="invite-box">{inviteUrl}</div>
          <button
            className="btn btn-dark"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(inviteUrl);
                toast.success("Linkul demo a fost copiat.");
              } catch {
                toast.error("Copiere indisponibilă. Selectează linkul afișat.");
              }
            }}
          >
            <Copy size={15} />
            Copiază linkul demo
          </button>
          {invite && (
            <Link
              to="/invite"
              search={{ token: invite.id }}
              className="btn btn-outline"
              onClick={() => setInvite(null)}
            >
              Deschide invitația demo <ArrowUpRight size={15} />
            </Link>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={promotion !== null}
        onOpenChange={(open) => {
          if (!open) setPromotion(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{promotion?.id ? "Modifică promoția" : "Creează o promoție"}</DialogTitle>
          <DialogDescription>
            Tu alegi recompensa și numărul de ștampile necesare.
          </DialogDescription>
          {promotion && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!promotion.id && !canCreatePromotion(data)) {
                  toast.error("Limita de promoții a fost atinsă.");
                  return;
                }
                const saved = { ...promotion, id: promotion.id || crypto.randomUUID() };
                setData((d) => {
                  const promotions = promotion.id
                    ? d.promotions.map((p) => (p.id === promotion.id ? saved : p))
                    : [...d.promotions, saved];
                  return {
                    ...d,
                    promotions,
                    stamps: Math.min(d.stamps, promotions[0]?.target ?? 8),
                  };
                });
                setPromotion(null);
                toast.success("Promoția demonstrativă a fost salvată.");
              }}
            >
              <label className="field">
                Numele promoției
                <input
                  required
                  value={promotion.name}
                  onChange={(e) => setPromotion({ ...promotion, name: e.target.value })}
                />
              </label>
              <label className="field">
                Ștampile necesare
                <input
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={promotion.target}
                  onChange={(e) => setPromotion({ ...promotion, target: Number(e.target.value) })}
                />
              </label>
              <label className="field">
                Recompensă
                <input
                  required
                  value={promotion.reward}
                  onChange={(e) => setPromotion({ ...promotion, reward: e.target.value })}
                  placeholder="Ex. o cafea gratuită"
                />
              </label>
              <p className="dialog-note">
                Dacă reduci pragul primei promoții, ștampilele demo se limitează la noul prag.
              </p>
              <button className="btn btn-dark">
                Salvează promoția <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={deletePromo !== null}
        onOpenChange={(open) => {
          if (!open) setDeletePromo(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Ștergi promoția?</DialogTitle>
          <DialogDescription>
            {deletePromo?.name}. Dacă ștergi promoția cardului RT-001, cardul va folosi următoarea
            promoție.
          </DialogDescription>
          <button
            className="btn btn-dark"
            onClick={() => {
              setData((d) => {
                const promotions = d.promotions.filter((p) => p.id !== deletePromo?.id);
                return { ...d, promotions, stamps: Math.min(d.stamps, promotions[0]?.target ?? 8) };
              });
              setDeletePromo(null);
            }}
          >
            Confirmă ștergerea promoției
          </button>
          <button className="btn btn-outline" onClick={() => setDeletePromo(null)}>
            Anulează
          </button>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}
