import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Plus, Minus, RotateCcw, MapPin } from "lucide-react";
import { useState } from "react";
import { useDemo } from "@/lib/demo-store";
export function StoreMap() {
  const { data } = useDemo();
  const [selected, setSelected] = useState("");
  return (
    <>
      <div className="map-surface">
        <TransformWrapper
          minScale={0.7}
          maxScale={5}
          wheel={{ step: 0.08 }}
          doubleClick={{ disabled: true }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="map-controls">
                <button aria-label="Mărește harta" onClick={() => zoomIn(0.2)}>
                  <Plus size={15} />
                </button>
                <button aria-label="Micșorează harta" onClick={() => zoomOut(0.2)}>
                  <Minus size={15} />
                </button>
                <button aria-label="Resetează harta" onClick={() => resetTransform()}>
                  <RotateCcw size={15} />
                </button>
              </div>
              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%" }}
                contentStyle={{ width: "100%", height: "100%" }}
              >
                <svg
                  viewBox="0 0 850 380"
                  width="100%"
                  height="100%"
                  role="img"
                  aria-label="Hartă schematică a magazinelor"
                >
                  <defs>
                    <pattern id="mapgrid" width="35" height="35" patternUnits="userSpaceOnUse">
                      <path
                        d="M 35 0 L 0 0 0 35"
                        fill="none"
                        stroke="var(--border)"
                        strokeWidth=".5"
                      />
                    </pattern>
                  </defs>
                  <rect width="850" height="380" fill="url(#mapgrid)" />
                  <g fill="var(--border)" stroke="var(--background)" strokeWidth="2">
                    <path d="M85 75L143 36 221 46 270 79 250 108 211 115 195 151 165 159 147 142 119 133 96 110Z M182 163L214 169 231 201 251 211 241 251 217 289 199 321 190 274 177 224 162 185Z" />
                    <path d="M374 83L404 53 439 57 457 88 446 106 416 110 410 132 383 120 368 99Z M390 141L441 133 472 161 468 194 448 238 420 263 402 235 381 194 371 161Z" />
                    <path d="M459 66L498 38 571 45 610 62 688 64 749 96 733 125 689 139 657 130 622 163 595 154 571 189 548 158 516 148 487 123 451 109Z M632 237L688 222 730 248 720 280 662 287 621 268Z" />
                    <path d="M276 30L309 21 329 46 302 62 280 49Z" />
                  </g>
                  <g fill="var(--muted-foreground)" fontSize="10" fontFamily="Arial">
                    <text x="118" y="90">
                      AMERICA DE NORD
                    </text>
                    <text x="164" y="222">
                      AMERICA DE SUD
                    </text>
                    <text x="387" y="184">
                      AFRICA
                    </text>
                    <text x="567" y="106">
                      ASIA
                    </text>
                    <text x="643" y="257">
                      OCEANIA
                    </text>
                    <text x="368" y="47">
                      EUROPA
                    </text>
                  </g>
                  <circle cx="433" cy="101" r="15" fill="var(--foreground)" opacity=".12" />
                  <circle cx="433" cy="101" r="7" fill="var(--foreground)" />
                  <path d="M445 101H490" stroke="var(--foreground)" />
                  <rect
                    x="490"
                    y="87"
                    width="124"
                    height="29"
                    rx="5"
                    fill="var(--card)"
                    stroke="var(--border)"
                  />
                  <text x="501" y="105" fontSize="10" fill="var(--foreground)">
                    {data.businesses.length} magazine · România
                  </text>
                </svg>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>
      <p className="map-caption">
        Hartă schematică demonstrativă · folosește rotița, gestul de apropiere sau butoanele pentru
        zoom; trage pentru deplasare. Nu reprezintă coordonate reale.
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
        {data.businesses.map((b) => (
          <button key={b.id} className="badge" onClick={() => setSelected(b.id)}>
            <MapPin size={12} />
            {b.name} · {b.city}
          </button>
        ))}
      </div>
      {selected && (
        <div className="inline-message">
          {data.businesses.find((b) => b.id === selected)?.name} · Plan{" "}
          {data.businesses.find((b) => b.id === selected)?.plan} · Magazin demonstrativ
        </div>
      )}
    </>
  );
}
