import { ArrowUpRight, Coffee, Gift, Check } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
export function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "brand-small" : ""}`}>
      <span className="brand-icon" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      retentio<span className="brand-period">.</span>
    </span>
  );
}
export function LoyaltyCard({
  stamps = 5,
  target = 8,
  qr = false,
}: {
  stamps?: number;
  target?: number;
  qr?: boolean;
}) {
  return (
    <div className="loyalty-card">
      <div className="card-top">
        <span className="coffee-wordmark">
          NOIR<span>COFFEE & GOOD COMPANY</span>
        </span>
        <ArrowUpRight size={20} />
      </div>
      <div className="card-title">
        Good coffee.
        <br />
        Better together.
      </div>
      <div className="stamp-grid">
        {Array.from({ length: target }, (_, i) => (
          <span key={i} className={`stamp ${i < stamps ? "stamp-filled" : ""}`}>
            {i < stamps ? (
              <Coffee size={22} strokeWidth={1.5} />
            ) : i === target - 1 ? (
              <Gift size={23} strokeWidth={1.4} />
            ) : (
              <span className="empty-stamp-dot" />
            )}
          </span>
        ))}
      </div>
      <div className="card-bottom">
        <span>
          {stamps} / {target} ștampile<span>Următoarea cafea e mai aproape.</span>
        </span>
        <span className="card-gift">
          <Gift size={17} />O cafea gratuită
        </span>
      </div>
      {qr && (
        <div className="card-qr">
          <QRCodeSVG value="retentio:demo:customer-001" size={116} />
          <span>Card demonstrativ · RT-001</span>
        </div>
      )}
    </div>
  );
}
export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <span className="check-item">
      <Check size={15} />
      {children}
    </span>
  );
}
