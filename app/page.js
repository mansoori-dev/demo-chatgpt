import { ArrowRight, Droplets, Heart, Leaf, ShieldCheck, Sparkles, Star, Sun, Truck, Wind } from "lucide-react";
import ChatWidget from "@/components/ChatWidget";
import ProductVisual from "@/components/ProductVisual";
import { AddToBagButton, CartButton, OpenChatButton } from "@/components/ui";
import { BRAND, PRODUCTS, formatPrice, getProduct } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <Bestsellers />
        <Concerns />
        <Ingredients />
        <Reviews />
        <ChatCta />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs tracking-wide text-cream/90">
      Free shipping on orders above {formatPrice(BRAND.freeShippingAbove)} · Cash on Delivery available
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/5 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-serif text-2xl font-medium tracking-tight">
          {BRAND.name.toLowerCase()}
          <span className="text-rose">.</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-ink/70 md:flex">
          <a href="#shop" className="transition hover:text-ink">Shop</a>
          <a href="#concerns" className="transition hover:text-ink">Skin concerns</a>
          <a href="#ingredients" className="transition hover:text-ink">Ingredients</a>
          <a href="#reviews" className="transition hover:text-ink">Reviews</a>
        </nav>
        <CartButton />
      </div>
    </header>
  );
}

function Hero() {
  const hero = getProduct("vitamin-c");
  const left = getProduct("moisturiser");
  const right = getProduct("sunscreen");

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-blush/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-2 md:pb-24 md:pt-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm ring-1 ring-ink/5">
            <Sparkles className="size-3.5 text-rose" /> Dermatologist tested · Clean beauty
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-tight md:text-6xl lg:text-7xl">
            Skin that glows <em className="font-normal italic text-rose">from within.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Gentle, science-backed skincare for real skin and everyday life. Simple routines, visible results.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#shop"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-rose"
            >
              Shop bestsellers <ArrowRight className="size-4" />
            </a>
            <OpenChatButton className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink shadow-sm ring-1 ring-ink/10 transition hover:ring-rose">
              <Sparkles className="size-4 text-rose" /> Find my routine
            </OpenChatButton>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["#F1C9BD", "#B4C7AC", "#F0B46A", "#EADBC8"].map((c, i) => (
                <span
                  key={c}
                  className="grid size-9 place-items-center rounded-full text-xs font-semibold text-ink/70 ring-2 ring-cream"
                  style={{ background: c }}
                >
                  {["A", "R", "S", "M"][i]}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1.5 font-semibold">4.9/5</span>
              </div>
              <p className="text-muted">Loved by 12,000+ customers</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <div className="absolute inset-x-4 bottom-0 top-0 rounded-t-full bg-linear-to-b from-blush to-sand" />
          <div className="absolute inset-x-4 bottom-0 h-24 rounded-b-3xl bg-linear-to-t from-sand to-transparent" />
          <ProductVisual product={left} className="absolute bottom-6 left-0 h-[34%] animate-float-slow drop-shadow-xl" style={{ animationDelay: "1.2s" }} />
          <ProductVisual product={hero} className="absolute bottom-8 left-1/2 h-[62%] -translate-x-1/2 animate-float drop-shadow-2xl" />
          <ProductVisual product={right} className="absolute bottom-6 right-0 h-[44%] animate-float-slow drop-shadow-xl" style={{ animationDelay: "0.6s" }} />

          <div className="absolute left-0 top-[14%] flex items-center gap-2.5 rounded-2xl bg-white/90 px-3.5 py-2.5 shadow-lg ring-1 ring-ink/5 backdrop-blur">
            <span className="grid size-8 place-items-center rounded-full bg-blush text-rose-dark">
              <Droplets className="size-4" />
            </span>
            <div className="text-xs leading-tight">
              <p className="font-semibold">Deep hydration</p>
              <p className="text-muted">All-day comfort</p>
            </div>
          </div>
          <div className="absolute right-0 top-[38%] flex items-center gap-2.5 rounded-2xl bg-white/90 px-3.5 py-2.5 shadow-lg ring-1 ring-ink/5 backdrop-blur">
            <span className="grid size-8 place-items-center rounded-full bg-[#dfe8db] text-[#35523C]">
              <Leaf className="size-4" />
            </span>
            <div className="text-xs leading-tight">
              <p className="font-semibold">Clean formulas</p>
              <p className="text-muted">No parabens</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: ShieldCheck, label: "Dermatologist tested" },
    { icon: Leaf, label: "Clean & vegan formulas" },
    { icon: Heart, label: "100% cruelty-free" },
    { icon: Truck, label: `Free shipping over ${formatPrice(BRAND.freeShippingAbove)}` },
  ];
  return (
    <section className="border-y border-ink/5 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-6 md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-sm font-medium text-ink/80">
            <Icon className="size-5 shrink-0 text-rose" />
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-muted">{children}</p>}
    </div>
  );
}

function Bestsellers() {
  return (
    <section id="shop" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Bestsellers" title="Everything your skin needs">
          Six hard-working essentials. No 12-step routines, no guesswork.
        </SectionHeading>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="group rounded-3xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
            >
              <div
                className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-2xl"
                style={{ background: `linear-gradient(160deg, ${p.color}66, ${p.color}22)` }}
              >
                {p.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
                    {p.badge}
                  </span>
                )}
                <ProductVisual product={p} className="h-[78%] transition duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]" />
              </div>
              <div className="px-1 pb-1 pt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted">{p.tagline}</p>
                <h3 className="mt-1.5 font-serif text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.description}</p>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{p.rating}</span>
                  <span className="text-muted">({p.reviews.toLocaleString("en-IN")} reviews)</span>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-lg font-semibold">{formatPrice(p.price)}</span>
                  <AddToBagButton />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Concerns() {
  const concerns = [
    { icon: Sparkles, title: "Acne & dark spots", text: "Calm breakouts and fade marks.", ask: { label: "Anything for acne & dark spots?", action: "acne" }, bg: "#dfe8db" },
    { icon: Droplets, title: "Dry, tight skin", text: "Deep hydration that lasts.", ask: { label: "I have dry skin", action: "skin:dry" }, bg: "#f4dcd3" },
    { icon: Sun, title: "Oily & shiny skin", text: "Balance oil without stripping.", ask: { label: "I have oily skin", action: "skin:oily" }, bg: "#f7ebc8" },
    { icon: Wind, title: "Sensitive & red", text: "Soothe and strengthen your barrier.", ask: { label: "I have sensitive skin", action: "skin:sensitive" }, bg: "#dbe8e3" },
  ];
  return (
    <section id="concerns" className="scroll-mt-20 bg-sand/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Shop by concern" title="What's your skin telling you?">
          Tap a concern and {BRAND.assistantName}, our skincare assistant, will suggest what works.
        </SectionHeading>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {concerns.map(({ icon: Icon, title, text, ask, bg }) => (
            <OpenChatButton
              key={title}
              ask={ask}
              className="group flex flex-col rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
            >
              <span className="grid size-12 place-items-center rounded-2xl text-ink" style={{ background: bg }}>
                <Icon className="size-5" />
              </span>
              <span className="mt-5 font-serif text-xl">{title}</span>
              <span className="mt-1 text-sm text-muted">{text}</span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-rose">
                Ask {BRAND.assistantName} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </OpenChatButton>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ingredients() {
  const jar = getProduct("cica");
  const items = [
    { name: "Niacinamide", text: "Controls oil, minimises pores and fades post-acne marks." },
    { name: "Vitamin C", text: "A powerful antioxidant that brightens and evens skin tone." },
    { name: "Ceramides", text: "Rebuild the skin barrier to lock moisture in." },
  ];
  return (
    <section id="ingredients" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2">
        <div className="relative grid aspect-square place-items-center rounded-[2.5rem] bg-linear-to-br from-[#dfe8db] to-[#c5dbcf]">
          <div className="absolute inset-10 rounded-full border border-white/60" />
          <div className="absolute inset-20 rounded-full border border-white/50" />
          <ProductVisual product={jar} className="relative h-[60%] animate-float drop-shadow-2xl" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">Our philosophy</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Clean formulas. Real results.</h2>
          <p className="mt-4 text-muted">
            We use proven actives at effective doses, and leave out everything your skin doesn&apos;t need.
          </p>
          <ul className="mt-8 space-y-5">
            {items.map((item, i) => (
              <li key={item.name} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white font-serif text-lg text-rose shadow-sm ring-1 ring-ink/5">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            {["No parabens", "No sulphates", "No mineral oil", "No added fragrance"].map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-muted ring-1 ring-ink/10">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    { name: "Ananya", skin: "Combination skin", text: "The Niacinamide serum cleared up my T-zone in a month. My skin has never looked this calm!" },
    { name: "Riya", skin: "Dry skin", text: "Finally a moisturiser that keeps my skin soft all day without feeling heavy or greasy." },
    { name: "Sana", skin: "Oily skin", text: "The sunscreen is genuinely invisible: no white cast, no shine. I wear it every single day." },
  ];
  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Reviews" title="Real skin, real glow" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl bg-cream p-7 ring-1 ring-ink/5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-blush font-semibold text-rose-dark">{r.name[0]}</span>
                <span className="text-sm">
                  <span className="block font-semibold">{r.name}</span>
                  <span className="text-muted">{r.skin}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChatCta() {
  return (
    <section className="px-5 py-20 md:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-center text-cream md:px-16 md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-rose/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-sage/25 blur-3xl" />
        <div className="relative">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-linear-to-br from-rose to-rose-dark">
            <Sparkles className="size-6" />
          </span>
          <h2 className="mt-6 font-serif text-4xl tracking-tight md:text-5xl">Not sure where to start?</h2>
          <p className="mx-auto mt-4 max-w-lg text-cream/70">
            Chat with {BRAND.assistantName}, our skincare assistant, and get a routine made for your skin in under a minute.
          </p>
          <OpenChatButton className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-cream px-7 text-sm font-semibold text-ink transition hover:bg-blush">
            Chat with {BRAND.assistantName} <ArrowRight className="size-4" />
          </OpenChatButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/5 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
        <a href="#top" className="font-serif text-xl text-ink">
          {BRAND.name.toLowerCase()}
          <span className="text-rose">.</span>
        </a>
        <nav className="flex flex-wrap justify-center gap-6">
          <a href="#shop" className="hover:text-ink">Shop</a>
          <a href="#concerns" className="hover:text-ink">Skin concerns</a>
          <a href="#ingredients" className="hover:text-ink">Ingredients</a>
          <a href="#reviews" className="hover:text-ink">Reviews</a>
        </nav>
        <p>© 2026 {BRAND.fullName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
