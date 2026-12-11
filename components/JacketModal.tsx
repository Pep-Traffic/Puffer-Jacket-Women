"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "@phosphor-icons/react";
import { useCart } from "./CartProvider";
import Hanger from "./Hanger";
import { swatchFor } from "@/lib/swatch";
import type { RailJacket } from "@/lib/catalog";

type View = "front" | "back";

// The product dialog from the rail. A light stage holds the product photo
// hanging from a hook; a floating card holds the details, the front or back
// toggle, sizes and the add to bag control. Prev and next move along the rail.
export default function JacketModal({
  jackets,
  index,
  onIndex,
  onClose,
}: {
  jackets: RailJacket[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const jacket = jackets[index];
  const total = jackets.length;

  return (
    <dialog
      ref={ref}
      className="jmodal"
      aria-label={jacket.name}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <JacketView key={jacket.slug} jacket={jacket} />

      <button type="button" className="jmodal__close" onClick={() => ref.current?.close()} aria-label="Close">
        <X size={18} aria-hidden="true" />
      </button>

      <nav className="jmodal__nav" aria-label="Browse jackets">
        <button
          type="button"
          onClick={() => onIndex((index - 1 + total) % total)}
          aria-label="Previous jacket"
        >
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <span>
          NO. {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => onIndex((index + 1) % total)} aria-label="Next jacket">
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </nav>
    </dialog>
  );
}

// Everything that depends on the jacket lives here, so switching jackets
// resets the view and the size choice.
function JacketView({ jacket }: { jacket: RailJacket }) {
  const { add } = useCart();
  const [view, setView] = useState<View>("front");
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const photo = view === "front" ? jacket.front : jacket.back;
  const price = jacket.price === null ? "Price to confirm" : `$${jacket.price}`;

  function handleAdd() {
    if (!size) return;
    add({ slug: jacket.slug, name: jacket.name, colour: jacket.colour, size });
    setAdded(true);
  }

  return (
    <div className="jmodal__stage">
      <div className="jmodal__card">
        <div className="jmodal__top">
          <span className="jmodal__no">Women&apos;s puffer</span>
          <span className="jmodal__price">{price}</span>
        </div>

        <h2 id="jmodal-title">{jacket.name}</h2>
        <p className="jmodal__summary">{jacket.summary}</p>

        <div className="jmodal__row">
          <div className="jmodal__toggle" role="group" aria-label="Choose a view">
            {(["front", "back"] as View[]).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                {v === "front" ? "Front" : "Back"}
              </button>
            ))}
          </div>
          <span className="jmodal__colour">
            <span className="jmodal__swatch" style={{ background: swatchFor(jacket.colour) }} aria-hidden="true" />
            {jacket.colour}
          </span>
        </div>

        <p className="jmodal__label">Choose a size</p>
        <div className="jmodal__sizes" role="group" aria-label="Sizes">
          {jacket.sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => {
                setSize(s);
                setAdded(false);
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <dl className="jmodal__specs">
          <dt>Length</dt>
          <dd>{jacket.details.length}</dd>
          <dt>Neck</dt>
          <dd>{jacket.details.neck}</dd>
          <dt>Pockets</dt>
          <dd>{jacket.details.pockets}</dd>
          <dt>Quilting</dt>
          <dd>{jacket.details.quilting}</dd>
        </dl>

        <button
          type="button"
          className="jmodal__add"
          onClick={handleAdd}
          disabled={!size}
          aria-live="polite"
        >
          {added ? (
            <>
              <Check size={16} aria-hidden="true" /> Added to bag
            </>
          ) : size ? (
            <>
              Add to bag <span className="jmodal__chip">{price}</span>
            </>
          ) : (
            "Choose a size first"
          )}
        </button>
      </div>

      <div className="jmodal__hang">
        <Hanger className="jmodal__hanger" />
        <img className="jmodal__image" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
      </div>
    </div>
  );
}
