"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import type { RailJacket } from "@/lib/catalog";
import { swatchFor } from "@/lib/swatch";
import { priceLabel } from "@/lib/price";
import JacketModal from "./JacketModal";

// A horizontal rail of jackets, each in its own tinted box. The photo sits
// inside the box and tilts a little toward the pointer; hovering or focusing
// shows the back. Selecting a box opens the details, sizes and the bag.
export default function JacketRail({ jackets }: { jackets: RailJacket[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }

  function step(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <>
      <div className="boxrail">
        <div className="boxrail__head">
          <p className="boxrail__count">{String(jackets.length).padStart(2, "0")} styles on the rail</p>
          <div className="boxrail__controls">
            <button type="button" onClick={() => step(-1)} aria-label="Scroll left">
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Scroll right">
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul ref={trackRef} className="boxrail__track" onScroll={onScroll}>
          {jackets.map((j, i) => (
            <li key={j.slug} className="boxrail__item">
              <Box jacket={j} index={i} onOpen={() => setOpenIndex(i)} />
            </li>
          ))}
        </ul>

        <div className="boxrail__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
        </div>
      </div>

      {openIndex !== null && (
        <JacketModal
          jackets={jackets}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

function Box({ jacket, index, onOpen }: { jacket: RailJacket; index: number; onOpen: () => void }) {
  const [hover, setHover] = useState(false);

  // Tilt the photo toward the pointer. CSS variables keep this off React state.
  function onMove(e: PointerEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--tx", `${(x * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ty", `${(-y * 8).toFixed(2)}deg`);
  }

  function onLeave(e: PointerEvent<HTMLButtonElement>) {
    setHover(false);
    e.currentTarget.style.setProperty("--tx", "0deg");
    e.currentTarget.style.setProperty("--ty", "0deg");
  }

  return (
    <button
      type="button"
      className="boxrail__box"
      style={{ ["--tint" as string]: swatchFor(jacket.colour) }}
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={onLeave}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`Open ${jacket.name}`}
    >
      <span className="boxrail__index">{String(index + 1).padStart(2, "0")}</span>
      <span className="boxrail__photo">
        <img
          className={`boxrail__img${hover ? " boxrail__img--hidden" : ""}`}
          src={jacket.front.src}
          alt=""
          width={jacket.front.width}
          height={jacket.front.height}
          loading="lazy"
        />
        <img
          className={`boxrail__img boxrail__img--back${hover ? " boxrail__img--shown" : ""}`}
          src={jacket.back.src}
          alt=""
          width={jacket.back.width}
          height={jacket.back.height}
          loading="lazy"
        />
      </span>
      <span className="boxrail__meta">
        <span className="boxrail__name">{jacket.name}</span>
        <span className="boxrail__price">{priceLabel(jacket.price)}</span>
      </span>
    </button>
  );
}
