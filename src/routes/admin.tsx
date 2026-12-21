import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2,
  Users,
  CreditCard,
  Globe2,
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  Search,
} from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { StoreMap } from "@/components/store-map";
import { useDemo, metadata, type Business, type Plan } from "@/lib/demo-store";
export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => ({
    ...(typeof search["tab"] === "string" ? { tab: search["tab"] } : {}),
  }),
  head: () =>
    metadata(
      "Administrare Retentio",
      "Administrare demonstrativă a firmelor, planurilor și paginilor publice Retentio.",
    ),
  component: Admin,
});
const tabs = [
  { id: "overview", label: "Privire de ansamblu" },
  { id: "businesses", label: "Firme & conturi" },
  { id: "plans", label: "Planuri & prețuri" },
  { id: "map", label: "Harta magazinelor" },
  { id: "settings", label: "Pagini publice" },
];
function Admin() {
  const { data, setData, ready } = useDemo();
  const search = Route.useSearch();
  const tab = tabs.some((t) => t.id === search.tab) ? (search.tab ?? "overview") : "overview";
  const [filter, setFilter] = useState("");
  const [business, setBusiness] = useState<Business | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [remove, setRemove] = useState<Business | null>(null);
  const filtered = data.businesses.filter((b) =>
    `${b.name} ${b.city}`.toLowerCase().includes(filter.toLowerCase()),
  );
  const newBusiness = () =>
    setBusiness({ id: "", name: "", city: "", plan: "Starter", employees: 2, promotions: 1 });
  return (
    <DashboardShell admin tab={tab}>
      <div className="dash-heading">
        <div>
          <h1>
            {tab === "overview"
              ? "Bun venit, echipa Retentio."
              : tabs.find((t) => t.id === tab)?.label}
          </h1>
          <p>
            {tab === "overview"
              ? "O imagine clară a afacerilor care cresc cu Retentio."
              : "Gestionează platforma, într-un singur loc."}
          </p>
        </div>
        {(tab === "overview" || tab === "businesses") && (
          <button className="btn btn-dark btn-small" onClick={newBusiness} disabled={!ready}>
            <Plus size={15} />
            Adaugă firmă
          </button>
        )}
      </div>
      <div className="metrics">
        <Metric
          label="Firme în platformă"
          value={String(data.businesses.length)}
          note="Conturi demonstrative"
          icon={Building2}
        />
        <Metric
          label="Sloturi de angajați"
          value={String(data.businesses.reduce((a, b) => a + b.employees, 0))}
          note="Alocate firmelor"
          icon={Users}
        />
        <Metric
          label="Planuri disponibile"
          value={String(data.plans.length)}
          note="Editabile în timp real în demo"
          icon={CreditCard}
        />
        <Metric
          label="Orașe reprezentate"
          value={String(new Set(data.businesses.map((b) => b.city)).size)}
          note="Locații demonstrative"
          icon={Globe2}
        />
      </div>
      <DashTabs admin tab={tab} items={tabs} />
      {(tab === "overview" || tab === "businesses") && (
        <section className="panel">
          <div className="panel-heading">
            <h2>{tab === "overview" ? "Afacerile din comunitatea Retentio" : "Toate firmele"}</h2>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Search size={15} />
              <input
                className="search-input"
                aria-label="Caută firme"
                placeholder="Caută o firmă sau un oraș..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </label>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>AFACERE</th>
                  <th>PLAN</th>
                  <th>ANGAJATI</th>
                  <th>PROMOȚII</th>
                  <th>STARE</th>
                  <th>ACȚIUNI</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <div className="table-business">
                        <span className="avatar">{b.name.slice(0, 2).toUpperCase()}</span>
                        <div>
                          {b.name}
                          <small>{b.city}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge">{b.plan}</span>
                    </td>
                    <td>{b.employees} sloturi</td>
                    <td>{b.promotions} active max.</td>
                    <td>
                      <span className="badge">
                        <span className="tiny-dot" />
                        Demo
                      </span>
                    </td>
                    <td>
                      <button
                        className="icon-button"
                        aria-label={`Modifică ${b.name}`}
                        onClick={() => setBusiness({ ...b })}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="icon-button"
                        aria-label={`Șterge ${b.name}`}
                        onClick={() => setRemove(b)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length && <div className="empty-state">Nicio firmă găsită.</div>}
          </div>
        </section>
      )}
      {tab === "overview" && (
        <div className="dash-two-col">
          <section className="panel">
            <div className="panel-heading">
              <h2>Fidelizare, la nivel global</h2>
              <span>Locații demo</span>
            </div>
            <StoreMap />
          </section>
          <section className="panel">
            <div className="panel-heading">
              <h2>Controlul platformei</h2>
            </div>
            <p className="body-copy" style={{ fontSize: 12 }}>
              De la primul card până la următoarea locație, totul începe cu o experiență simplă.
            </p>
            {data.plans.map((p) => (
              <div className="retention-row" key={p.name}>
                <span>
                  {p.name}
                  <small>
                    {p.employees} angajați · {p.promotions} promoții
                  </small>
                </span>
                <strong>€{p.price}</strong>
              </div>
            ))}
          </section>
        </div>
      )}
      {tab === "plans" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Planuri & oferte</h2>
            <span>Modificările apar și pe pagina Prețuri</span>
          </div>
          <div className="promotion-grid">
            {data.plans.map((p) => (
              <article className="promotion-card" key={p.name}>
                <span className="badge">{p.name}</span>
                <h3>€{p.price} / lună</h3>
                <p>
                  {p.employees} conturi angajați · {p.promotions} promoții
                  <br />
                  {p.features.join(" · ")}
                </p>
                <button className="btn btn-outline btn-small" onClick={() => setPlan({ ...p })}>
                  <Pencil size={14} />
                  Modifică planul
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
      {tab === "map" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Magazinele Retentio</h2>
            <span>{data.businesses.length} firme demonstrative</span>
          </div>
          <StoreMap />
        </section>
      )}
      {tab === "settings" && (
        <section className="panel">
          <div className="panel-heading">
            <h2>Vizibilitate în meniul public</h2>
          </div>
          <p className="dialog-note">
            Schimbă paginile afișate în navigarea principală. Paginile rămân accesibile prin link
            direct și în subsol; această setare nu controlează accesul.
          </p>
          {(
            [
              { key: "showPricing", label: "Pagina Prețuri" },
              { key: "showAbout", label: "Pagina Despre noi" },
              { key: "showContact", label: "Pagina Contact" },
            ] as const
          ).map((item) => (
            <div className="switch-row" key={item.key}>
              <span>
                {item.label}
                <small>{data[item.key] ? "Vizibilă" : "Ascunsă"} în meniul principal</small>
              </span>
              <Switch
                aria-label={item.label}
                checked={data[item.key]}
                onCheckedChange={(checked) => setData((d) => ({ ...d, [item.key]: checked }))}
              />
            </div>
          ))}
        </section>
      )}
      <Dialog
        open={business !== null}
        onOpenChange={(open) => {
          if (!open) setBusiness(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{business?.id ? "Modifică firma" : "Adaugă o firmă"}</DialogTitle>
          <DialogDescription>
            Cont demonstrativ. Nu se creează acces real sau credențiale.
          </DialogDescription>
          {business && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const saved = { ...business, id: business.id || crypto.randomUUID() };
                setData((d) => ({
                  ...d,
                  businesses: business.id
                    ? d.businesses.map((b) => (b.id === business.id ? saved : b))
                    : [...d.businesses, saved],
                }));
                setBusiness(null);
                toast.success("Firma demonstrativă a fost salvată.");
              }}
            >
              <label className="field">
                Numele firmei
                <input
                  required
                  value={business.name}
                  onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                />
              </label>
              <label className="field">
                Oraș
                <input
                  required
                  value={business.city}
                  onChange={(e) => setBusiness({ ...business, city: e.target.value })}
                />
              </label>
              <label className="field">
                Plan
                <Select
                  value={business.plan}
                  onValueChange={(value) => {
                    const p = data.plans.find((x) => x.name === value);
                    setBusiness({
                      ...business,
                      plan: value,
                      employees: p?.employees ?? 2,
                      promotions: p?.promotions ?? 1,
                    });
                  }}
                >
                  <SelectTrigger aria-label="Plan">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {data.plans.map((p) => (
                      <SelectItem value={p.name} key={p.name}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
              <div className="field-row">
                <label className="field">
                  Sloturi angajați
                  <input
                    required
                    type="number"
                    min="1"
                    max="1000"
                    value={business.employees}
                    onChange={(e) =>
                      setBusiness({ ...business, employees: Number(e.target.value) })
                    }
                  />
                </label>
                <label className="field">
                  Promoții maxime
                  <input
                    required
                    type="number"
                    min="1"
                    max="1000"
                    value={business.promotions}
                    onChange={(e) =>
                      setBusiness({ ...business, promotions: Number(e.target.value) })
                    }
                  />
                </label>
              </div>
              <button className="btn btn-dark" type="submit">
                Salvează firma <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={plan !== null}
        onOpenChange={(open) => {
          if (!open) setPlan(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Modifică planul {plan?.name}</DialogTitle>
          <DialogDescription>
            Prețul și oferta se actualizează pe pagina publică în acest browser.
          </DialogDescription>
          {plan && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setData((d) => ({
                  ...d,
                  plans: d.plans.map((p) => (p.name === plan.name ? plan : p)),
                }));
                setPlan(null);
                toast.success("Planul demonstrativ a fost actualizat.");
              }}
            >
              <label className="field">
                Preț lunar (€)
                <input
                  type="number"
                  min="0"
                  required
                  value={plan.price}
                  onChange={(e) => setPlan({ ...plan, price: Number(e.target.value) })}
                />
              </label>
              <div className="field-row">
                <label className="field">
                  Angajați
                  <input
                    type="number"
                    min="1"
                    required
                    value={plan.employees}
                    onChange={(e) => setPlan({ ...plan, employees: Number(e.target.value) })}
                  />
                </label>
                <label className="field">
                  Promoții
                  <input
                    type="number"
                    min="1"
                    required
                    value={plan.promotions}
                    onChange={(e) => setPlan({ ...plan, promotions: Number(e.target.value) })}
                  />
                </label>
              </div>
              <label className="field">
                Ce oferă planul (o opțiune pe linie)
                <textarea
                  required
                  value={plan.features.join("\n")}
                  onChange={(e) =>
                    setPlan({ ...plan, features: e.target.value.split("\n").filter(Boolean) })
                  }
                />
              </label>
              <p className="dialog-note">
                Sloturile firmelor existente rămân neschimbate. Le poți modifica separat.
              </p>
              <button className="btn btn-dark">
                Salvează planul <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={remove !== null}
        onOpenChange={(open) => {
          if (!open) setRemove(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Ștergi {remove?.name}?</DialogTitle>
          <DialogDescription>
            Firma va fi eliminată din acest demo. Nu afectează conturi reale.
          </DialogDescription>
          <button
            className="btn btn-dark"
            onClick={() => {
              setData((d) => ({
                ...d,
                businesses: d.businesses.filter((b) => b.id !== remove?.id),
              }));
              setRemove(null);
              toast.success("Firma demonstrativă a fost eliminată.");
            }}
          >
            Confirmă ștergerea
          </button>
          <button className="btn btn-outline" onClick={() => setRemove(null)}>
            Anulează
          </button>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}
