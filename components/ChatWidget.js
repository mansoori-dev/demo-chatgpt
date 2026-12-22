"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Lock, MessageCircle, RotateCcw, Send, Sparkles, Star, X } from "lucide-react";
import { BRAND, formatPrice, getProduct } from "@/lib/brand";
import {
  COUNTRIES,
  ROUTINE,
  getResponse,
  looksLikePhone,
  matchIntent,
  newContext,
  validatePhone,
} from "@/lib/chat-script";
import ProductVisual from "./ProductVisual";
import { AddToBagButton, WhatsAppIcon } from "./ui";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// How long the "typing…" dots show before a message appears.
function typingTime(msg) {
  if (msg.type === "text") return Math.min(1500, 450 + msg.text.length * 12);
  return 800;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [replies, setReplies] = useState([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("text"); // "text" | "phone"
  const [input, setInput] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [phoneError, setPhoneError] = useState("");
  const [teaser, setTeaser] = useState(false);
  const [unread, setUnread] = useState(0);

  const ctxRef = useRef(newContext());
  const runRef = useRef(0);
  const idRef = useRef(0);
  const startedRef = useRef(false);
  const openRef = useRef(false);
  const busyRef = useRef(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const setBusyBoth = useCallback((v) => {
    busyRef.current = v;
    setBusy(v);
  }, []);

  const push = useCallback((from, content) => {
    setMessages((m) => [...m, { id: ++idRef.current, from, ...content }]);
    if (from === "bot" && !openRef.current) setUnread((u) => u + 1);
  }, []);

  // Plays the assistant's messages one by one with a typing indicator.
  // Returns false if the conversation was restarted midway.
  const play = useCallback(
    async (res) => {
      const run = runRef.current;
      setBusyBoth(true);
      setReplies([]);
      setMode("text");
      for (const msg of res.messages) {
        setTyping(true);
        await wait(typingTime(msg));
        if (run !== runRef.current) return false;
        setTyping(false);
        push("bot", msg);
        await wait(220);
        if (run !== runRef.current) return false;
      }
      setReplies(res.replies || []);
      setMode(res.mode || "text");
      setBusyBoth(false);
      return true;
    },
    [push, setBusyBoth],
  );

  const restart = useCallback(() => {
    runRef.current += 1;
    ctxRef.current = newContext();
    setMessages([]);
    setReplies([]);
    setTyping(false);
    setMode("text");
    setInput("");
    setPhone("");
    setPhoneError("");
    setBusyBoth(false);
    play(getResponse("greet", ctxRef.current));
  }, [play, setBusyBoth]);

  const runAction = useCallback(
    (action, label) => {
      if (action === "restart") return restart();
      if (label) push("user", { type: "text", text: label });
      return play(getResponse(action, ctxRef.current));
    },
    [play, push, restart],
  );

  const openChat = useCallback(
    async (ask) => {
      setOpen(true);
      setTeaser(false);
      setUnread(0);
      if (!startedRef.current) {
        startedRef.current = true;
        const greet = getResponse("greet", ctxRef.current);
        const done = await play(ask ? { ...greet, replies: [] } : greet);
        if (done && ask) runAction(ask.action, ask.label);
      } else if (ask && !busyRef.current) {
        runAction(ask.action, ask.label);
      }
    },
    [play, runAction],
  );

  // Buttons elsewhere on the page can open the chat ("Find my routine", concern cards…).
  useEffect(() => {
    const onOpen = (e) => openChat(e.detail?.ask);
    window.addEventListener("chat:open", onOpen);
    return () => window.removeEventListener("chat:open", onOpen);
  }, [openChat]);

  // A friendly nudge a few seconds after the page loads.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!startedRef.current && !openRef.current) {
        setTeaser(true);
        setUnread(1);
      }
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  // Escape closes the chat.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On phones the chat is full screen, so stop the page behind it from scrolling.
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 639px)").matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, replies, open]);

  // Focus the right input once the assistant has finished (desktop only, so phones don't pop the keyboard).
  useEffect(() => {
    if (!open || busy || !window.matchMedia("(min-width: 640px)").matches) return;
    (mode === "phone" ? phoneRef : inputRef).current?.focus();
  }, [open, busy, mode]);

  const submitLead = (raw, c = country) => {
    const result = validatePhone(raw, c);
    if (result.error) {
      setPhoneError(result.error);
      return false;
    }
    setPhoneError("");
    setPhone("");
    ctxRef.current.leadPhone = result.phone;
    try {
      // Demo only: no backend, so leads are kept in this browser's storage.
      const leads = JSON.parse(localStorage.getItem("chat-demo-leads") || "[]");
      leads.push({ phone: result.phone, topics: ctxRef.current.topics, at: new Date().toISOString() });
      localStorage.setItem("chat-demo-leads", JSON.stringify(leads));
    } catch {}
    push("user", { type: "text", text: result.phone });
    play(getResponse("lead-saved", ctxRef.current));
    return true;
  };

  const onSendText = (e) => {
    e.preventDefault();
    const value = input.trim();
    if (!value || busyRef.current) return;
    setInput("");
    if (looksLikePhone(value) && !ctxRef.current.leadPhone) {
      const india = COUNTRIES[0];
      if (validatePhone(value, india).phone) {
        submitLead(value, india);
        return;
      }
    }
    push("user", { type: "text", text: value });
    play(getResponse(matchIntent(value), ctxRef.current));
  };

  const onSendPhone = (e) => {
    e.preventDefault();
    if (busyRef.current) return;
    submitLead(phone);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Teaser bubble */}
      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed bottom-24 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-[290px] origin-bottom-right"
          >
            <button
              type="button"
              onClick={() => openChat()}
              className="w-full rounded-2xl rounded-br-md bg-white p-4 text-left shadow-xl shadow-ink/10 ring-1 ring-ink/5 transition hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2 text-xs font-medium text-muted">
                <Avatar size="xs" /> {BRAND.assistantName} · {BRAND.fullName}
              </span>
              <span className="mt-2 block text-[15px] leading-snug text-ink">
                Hi there 👋 Not sure which product is right for you? I can help you in 30 seconds!
              </span>
            </button>
            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => {
                setTeaser(false);
                setUnread(0);
              }}
              className="absolute -left-2 -top-2 grid size-6 place-items-center rounded-full bg-white text-muted shadow ring-1 ring-ink/10 hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher button */}
      <motion.button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={open ? "Close chat" : `Chat with ${BRAND.assistantName}`}
        aria-expanded={open}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className={`fixed bottom-5 right-5 z-50 size-16 place-items-center rounded-full bg-linear-to-br from-rose to-rose-dark text-white shadow-xl shadow-rose/30 ${
          open ? "hidden sm:grid" : "grid"
        }`}
      >
        {!open && <span className="absolute inset-0 animate-ping-slow rounded-full bg-rose" aria-hidden="true" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative"
          >
            {open ? <X className="size-7" /> : <MessageCircle className="size-7" />}
          </motion.span>
        </AnimatePresence>
        {unread > 0 && !open && (
          <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-bold text-white ring-2 ring-cream">
            {unread}
          </span>
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`Chat with ${BRAND.assistantName}`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed inset-0 z-50 flex origin-bottom-right flex-col overflow-hidden bg-cream sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[min(660px,calc(100dvh-8rem))] sm:w-[390px] sm:rounded-3xl sm:shadow-2xl sm:shadow-ink/20 sm:ring-1 sm:ring-ink/10"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-cream">
              <div className="relative">
                <Avatar size="md" />
                <span className="absolute bottom-0 right-0 size-3 rounded-full bg-emerald-400 ring-2 ring-ink" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold leading-tight">
                  {BRAND.assistantName} · {BRAND.fullName}
                </p>
                <p className="text-xs text-cream/60">Skincare assistant · Online now</p>
              </div>
              <button
                type="button"
                onClick={restart}
                aria-label="Start over"
                title="Start over"
                className="grid size-9 place-items-center rounded-full text-cream/70 transition hover:bg-white/10 hover:text-cream"
              >
                <RotateCcw className="size-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid size-9 place-items-center rounded-full text-cream/70 transition hover:bg-white/10 hover:text-cream"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="chat-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              <div className="mb-5 flex flex-col items-center text-center">
                <Avatar size="lg" />
                <p className="mt-3 font-serif text-xl">Hi, I&apos;m {BRAND.assistantName} ✨</p>
                <p className="mt-0.5 text-xs text-muted">Your personal skincare assistant</p>
                <span className="mt-4 rounded-full bg-sand px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
                  Today
                </span>
              </div>

              <div className="space-y-2">
                {messages.map((m, i) => {
                  const next = messages[i + 1];
                  const lastInGroup = !next || next.from !== m.from;
                  return (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={lastInGroup ? "pb-2" : ""}
                    >
                      {m.from === "user" ? (
                        <UserBubble text={m.text} />
                      ) : (
                        <BotRow showAvatar={lastInGroup && !(typing && i === messages.length - 1)}>
                          <BotContent message={m} />
                        </BotRow>
                      )}
                    </motion.div>
                  );
                })}

                {typing && (
                  <BotRow showAvatar>
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-sm ring-1 ring-ink/5" aria-label={`${BRAND.assistantName} is typing`}>
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="size-2 animate-typing rounded-full bg-muted" style={{ animationDelay: `${d * 0.15}s` }} />
                      ))}
                    </div>
                  </BotRow>
                )}

                {!busy && replies.length > 0 && (
                  <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                    className="flex flex-wrap justify-end gap-2 pt-1 pl-9"
                  >
                    {replies.map((r) => (
                      <motion.button
                        key={r.action + r.label}
                        type="button"
                        variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                        onClick={() => runAction(r.action, r.label)}
                        className="rounded-full border border-rose/35 bg-white px-3.5 py-2 text-left text-[13.5px] font-medium text-rose-dark shadow-sm transition-colors hover:border-rose hover:bg-rose hover:text-white"
                      >
                        {r.label}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Composer */}
            <div className="border-t border-ink/5 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {mode === "phone" ? (
                <form onSubmit={onSendPhone} noValidate>
                  <label htmlFor="chat-phone" className="flex items-center gap-1.5 px-1 text-xs font-semibold text-ink">
                    <WhatsAppIcon className="size-3.5 text-whatsapp-dark" /> Your WhatsApp number
                  </label>
                  <div className="mt-2 flex gap-2">
                    <div
                      className={`flex min-w-0 flex-1 items-center rounded-xl bg-cream ring-1 transition focus-within:ring-2 ${
                        phoneError ? "ring-red-400" : "ring-ink/10 focus-within:ring-whatsapp"
                      }`}
                    >
                      <select
                        aria-label="Country code"
                        value={country.code}
                        onChange={(e) => {
                          setCountry(COUNTRIES.find((c) => c.code === e.target.value));
                          setPhoneError("");
                        }}
                        className="h-full cursor-pointer rounded-l-xl bg-transparent pl-3 pr-1 text-sm font-semibold text-ink outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.code} +{c.dial}
                          </option>
                        ))}
                      </select>
                      <span className="h-5 w-px bg-ink/10" />
                      <input
                        id="chat-phone"
                        ref={phoneRef}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder={country.placeholder}
                        value={phone}
                        maxLength={16}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/[^\d\s-]/g, ""));
                          setPhoneError("");
                        }}
                        aria-invalid={!!phoneError}
                        aria-describedby={phoneError ? "chat-phone-error" : undefined}
                        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-ink outline-none placeholder:text-muted/60 sm:text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={busy}
                      className="flex shrink-0 items-center gap-1.5 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 disabled:opacity-50"
                    >
                      Send <Send className="size-4" />
                    </button>
                  </div>
                  {phoneError ? (
                    <p id="chat-phone-error" role="alert" className="mt-1.5 px-1 text-xs font-medium text-red-600">
                      {phoneError}
                    </p>
                  ) : (
                    <p className="mt-1.5 flex items-center gap-1 px-1 text-[11px] text-muted">
                      <Lock className="size-3" /> We&apos;ll only use this to send your routine. No spam, ever.
                    </p>
                  )}
                </form>
              ) : (
                <form onSubmit={onSendText} className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question…"
                    aria-label="Type your question"
                    maxLength={300}
                    className="min-w-0 flex-1 rounded-full bg-cream px-4 py-3 text-base text-ink outline-none ring-1 ring-ink/10 transition placeholder:text-muted/70 focus:ring-2 focus:ring-rose/50 sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || busy}
                    aria-label="Send message"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-cream transition hover:bg-rose disabled:opacity-30 disabled:hover:bg-ink"
                  >
                    <Send className="size-[18px]" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

// ── Pieces ───────────────────────────────────────────────────

function Avatar({ size = "sm" }) {
  const sizes = {
    xs: "size-5 [&>svg]:size-3",
    sm: "size-7 [&>svg]:size-3.5",
    md: "size-10 [&>svg]:size-5",
    lg: "size-14 [&>svg]:size-6",
  };
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-rose to-rose-dark text-white ${sizes[size]}`}>
      <Sparkles />
    </span>
  );
}

function BotRow({ showAvatar, children }) {
  return (
    <div className="flex items-end gap-2">
      <span className="w-7 shrink-0">{showAvatar && <Avatar size="sm" />}</span>
      <div className="min-w-0 max-w-[86%]">{children}</div>
    </div>
  );
}

function UserBubble({ text }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[80%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14.5px] leading-relaxed text-cream">
        {text}
      </p>
    </div>
  );
}

function Rich({ text }) {
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={j} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={j}>{part}</Fragment>
        ),
      )}
    </Fragment>
  ));
}

const bubble = "rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-[14.5px] leading-relaxed text-ink shadow-sm ring-1 ring-ink/5";

function BotContent({ message }) {
  switch (message.type) {
    case "products":
      return (
        <div className="space-y-2">
          {message.ids.map((id) => {
            const p = getProduct(id);
            return (
              <div key={id} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-3 shadow-sm ring-1 ring-ink/5">
                <div className="grid size-16 shrink-0 place-items-center rounded-xl" style={{ background: `${p.color}55` }}>
                  <ProductVisual product={p} className="h-14" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                  <p className="truncate text-xs text-muted">{p.bestFor}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      {formatPrice(p.price)}
                      <span className="flex items-center gap-0.5 text-xs font-normal text-muted">
                        <Star className="size-3 fill-amber-400 text-amber-400" /> {p.rating}
                      </span>
                    </span>
                    <AddToBagButton small />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );

    case "list":
      return (
        <ul className={`${bubble} space-y-2.5 py-3`}>
          {message.items.map((item, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="shrink-0">{item.icon}</span>
              <span>
                <Rich text={item.text} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "routine":
      return (
        <div className={`${bubble} space-y-3 py-3`}>
          {ROUTINE.map((part) => (
            <div key={part.title}>
              <p className="font-semibold">{part.title}</p>
              <ol className="mt-1.5 space-y-1.5">
                {part.steps.map((s, i) => (
                  <li key={s.step} className="flex items-start gap-2.5 text-[13.5px]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blush text-[11px] font-bold text-rose-dark">
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-medium">{s.step}:</span> <span className="text-muted">{s.product}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      );

    case "whatsapp":
      return (
        <div className="rounded-2xl bg-[#e9f8ef] p-4 ring-1 ring-whatsapp/30">
          <p className="flex items-center gap-2 font-semibold text-whatsapp-dark">
            <WhatsAppIcon className="size-5" /> Chat with our skin expert
          </p>
          <p className="mt-1 text-[13px] leading-snug text-ink/70">
            Get a personalised routine and your 10% OFF code. Usually replies within minutes.
          </p>
          <a
            href={message.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95"
          >
            <WhatsAppIcon className="size-4" /> Continue on WhatsApp
          </a>
        </div>
      );

    default:
      return (
        <div className={bubble}>
          <Rich text={message.text} />
        </div>
      );
  }
}
