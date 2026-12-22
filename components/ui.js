"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

// Opens the chat widget from anywhere on the page.
// `ask` (optional) = { label, action }, sent as the visitor's first question.
export function openChat(ask) {
  window.dispatchEvent(new CustomEvent("chat:open", { detail: { ask } }));
}

export function OpenChatButton({ ask, className = "", children, ...props }) {
  return (
    <button type="button" onClick={() => openChat(ask)} className={className} {...props}>
      {children}
    </button>
  );
}

export function AddToBagButton({ small = false }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("cart:add"));
        setAdded(true);
      }}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-medium transition-colors ${
        added ? "bg-sage text-white" : "bg-ink text-cream hover:bg-rose"
      } ${small ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm"}`}
    >
      {added ? <Check className={small ? "size-3.5" : "size-4"} /> : <ShoppingBag className={small ? "size-3.5" : "size-4"} />}
      {added ? "Added" : small ? "Add" : "Add to bag"}
    </button>
  );
}

export function CartButton() {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onAdd = () => {
      setCount((c) => c + 1);
      setBump(true);
      setTimeout(() => setBump(false), 300);
    };
    window.addEventListener("cart:add", onAdd);
    return () => window.removeEventListener("cart:add", onAdd);
  }, []);

  return (
    <span
      className={`relative grid size-10 place-items-center rounded-full text-ink transition-transform hover:bg-sand ${bump ? "scale-110" : ""}`}
      aria-label={`Shopping bag, ${count} items`}
      role="status"
    >
      <ShoppingBag className="size-5" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </span>
  );
}

export function WhatsAppIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
