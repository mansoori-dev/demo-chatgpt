// ─────────────────────────────────────────────────────────────
//  Chatbot script: every message the assistant can send.
//  No API or backend: answers are pre-written and picked by
//  button clicks or simple keyword matching on typed text.
// ─────────────────────────────────────────────────────────────

import { BRAND, PRODUCTS } from "./brand";

// Message helpers. Text supports **bold** and line breaks.
const text = (t) => ({ type: "text", text: t });
const products = (...ids) => ({ type: "products", ids });
const list = (items) => ({ type: "list", items });

// The main questions, shown as buttons.
export const MAIN_QUESTIONS = [
  { label: "Which products suit my skin type?", action: "skin-type" },
  { label: "How do I start a skincare routine?", action: "routine" },
  { label: "Anything for acne & dark spots?", action: "acne" },
  { label: "Shipping, COD & returns", action: "shipping" },
];

const TOPIC_NAMES = {
  "skin-type": "products for my skin type",
  routine: "a skincare routine",
  acne: "acne & dark spots",
  shipping: "shipping & returns",
  safe: "ingredients & safety",
};

const SKIN_TYPES = [
  { label: "Oily", action: "skin:oily" },
  { label: "Dry", action: "skin:dry" },
  { label: "Combination", action: "skin:combination" },
  { label: "Sensitive", action: "skin:sensitive" },
  { label: "Not sure 🤔", action: "skin:unsure" },
];

const DONE = { label: "That's all, thanks 👍", action: "done" };
const MENU = { label: "Ask another question", action: "menu" };
const RESTART = { label: "Start over", action: "restart" };
const LATER = { label: "Maybe later", action: "later" };

export const COUNTRIES = [
  { code: "IN", dial: "91", lengths: [10], pattern: /^[6-9]\d{9}$/, placeholder: "98765 43210" },
  { code: "AE", dial: "971", lengths: [9], placeholder: "50 123 4567" },
  { code: "US", dial: "1", lengths: [10], placeholder: "201 555 0123" },
  { code: "GB", dial: "44", lengths: [10], placeholder: "7400 123456" },
  { code: "SA", dial: "966", lengths: [9], placeholder: "50 123 4567" },
];

export function newContext() {
  return { asked: new Set(), topics: [], skinType: null, leadPhone: null };
}

// ── Answers ──────────────────────────────────────────────────

const SKIN_ANSWERS = {
  oily: {
    name: "Oily",
    messages: [
      text("Oily skin loves **light, balancing** formulas 💧 These two will keep the shine in check without drying you out:"),
      products("niacinamide", "cleanser"),
      text("💡 **Tip:** Don't skip moisturiser! Dehydrated skin actually makes more oil. A light gel layer is perfect."),
    ],
  },
  dry: {
    name: "Dry",
    messages: [
      text("Dry skin needs **deep hydration** and a strong skin barrier 🌸 Here's what I'd recommend:"),
      products("moisturiser", "cleanser"),
      text("💡 **Tip:** Apply your moisturiser on slightly damp skin. It locks in up to 2× more hydration."),
    ],
  },
  combination: {
    name: "Combination",
    messages: [
      text("Combination skin is all about **balance** ⚖️ Treat each zone differently:"),
      products("niacinamide", "moisturiser"),
      text("💡 **Tip:** Use the Niacinamide serum on your T-zone (forehead, nose, chin) and the moisturiser more generously on your cheeks."),
    ],
  },
  sensitive: {
    name: "Sensitive",
    messages: [
      text("Sensitive skin needs **gentle, calming** care 🌿 These are fragrance-free and super soothing:"),
      products("cica", "cleanser"),
      text("💡 **Tip:** Always patch-test a new product on your inner arm for 24 hours before using it on your face."),
    ],
  },
};

function lead(ctx, intro = []) {
  if (ctx.leadPhone) {
    return {
      messages: [
        ...intro,
        text(`Our skin expert already has your number (**${ctx.leadPhone}**) and will message you on WhatsApp shortly 😊`),
        { type: "whatsapp", href: whatsappLink(ctx) },
      ],
      replies: [MENU, RESTART],
    };
  }
  return {
    messages: [
      ...intro,
      text("Would you like a **personalised routine** from our skin expert? 💬"),
      text("Just share your WhatsApp number below. We'll send your routine along with an exclusive **10% OFF** code 🎁"),
    ],
    mode: "phone",
    replies: [LATER],
  };
}

// Wraps an answer: remembers the topic, then asks "anything else?"
// When every question has been asked, it moves on to the number capture.
function answer(ctx, topic, messages) {
  ctx.asked.add(topic);
  if (!ctx.topics.includes(topic)) ctx.topics.push(topic);
  const remaining = MAIN_QUESTIONS.filter((q) => !ctx.asked.has(q.action));
  if (remaining.length === 0) {
    return lead(ctx, [...messages, text("I hope that helps! 😊")]);
  }
  return {
    messages: [...messages, text("Is there anything else I can help you with? 😊")],
    replies: [...remaining, DONE],
  };
}

export function getResponse(action, ctx) {
  if (action.startsWith("skin:")) {
    const type = action.slice(5);
    if (type === "unsure") {
      return {
        messages: [
          text("No worries, here's a quick 30-second test 👇"),
          list([
            { icon: "🧼", text: "Wash your face with a gentle cleanser and pat dry." },
            { icon: "⏱️", text: "Wait 30 minutes without applying anything." },
            { icon: "✨", text: "**Shiny all over** → Oily\n**Tight or flaky** → Dry\n**Shiny only on T-zone** → Combination\n**Red, itchy or stingy** → Sensitive" },
          ]),
          text("So, which one sounds like you?"),
        ],
        replies: SKIN_TYPES.filter((s) => s.action !== "skin:unsure"),
      };
    }
    const skin = SKIN_ANSWERS[type];
    ctx.skinType = skin.name;
    return answer(ctx, "skin-type", skin.messages);
  }

  switch (action) {
    case "greet":
      return {
        messages: [
          text(`Hi there! 👋 Welcome to **${BRAND.fullName}**.`),
          text(`I'm ${BRAND.assistantName}, your skincare assistant. I can help you find the right products for your skin in under a minute ✨ What would you like to know?`),
        ],
        replies: MAIN_QUESTIONS,
      };

    case "skin-type":
      return {
        messages: [
          text("Great question! Every skin is different, so let's find your perfect match 🌿"),
          text("First, how would you describe your skin type?"),
        ],
        replies: SKIN_TYPES,
      };

    case "routine":
      return answer(ctx, "routine", [
        text("Here's a simple 3-step routine that works for almost everyone ✨"),
        { type: "routine" },
        text("💡 **Tip:** Add one new product at a time and give it **4–6 weeks** to show results. Consistency beats everything!"),
      ]);

    case "acne":
      return answer(ctx, "acne", [
        text("Acne and dark spots are super common, so you're definitely not alone 💛"),
        text("Our **Niacinamide 10% Serum** controls oil, calms active breakouts and fades post-acne marks. Pair it with **Vitamin C** in the morning to brighten dark spots faster:"),
        products("niacinamide", "vitamin-c"),
        text("Most customers see **clearer skin in 4–6 weeks**. And never skip sunscreen, because sun exposure makes dark spots darker ☀️"),
      ]);

    case "shipping":
      return answer(ctx, "shipping", [
        text("Here's everything you need to know 📦"),
        list([
          { icon: "🚚", text: `**Free shipping** on orders above ${BRAND.currency}${BRAND.freeShippingAbove}` },
          { icon: "⚡", text: "Delivered in **3–5 business days** across India" },
          { icon: "💵", text: "**Cash on Delivery** available" },
          { icon: "↩️", text: "**7-day easy returns** on unopened products" },
        ]),
      ]);

    case "safe":
      return answer(ctx, "safe", [
        text("Yes! All our formulas are **dermatologist-tested**, **cruelty-free** and free from parabens, sulphates and added fragrance 🌿"),
        text("If you're pregnant, breastfeeding or have a skin condition, we recommend checking with your doctor first. Our expert can guide you too."),
      ]);

    case "price":
      return lead(ctx, [
        text(`Our products range from **${BRAND.currency}449 to ${BRAND.currency}899** 💸 and there's free shipping above ${BRAND.currency}${BRAND.freeShippingAbove}.`),
      ]);

    case "greeting":
      return {
        messages: [text("Hello! 😊 How can I help you today? Pick a question below or type your own.")],
        replies: MAIN_QUESTIONS.filter((q) => !ctx.asked.has(q.action)).concat(ctx.asked.size ? [DONE] : []),
      };

    case "menu":
      return {
        messages: [text("Sure! What would you like to know? 😊")],
        replies: MAIN_QUESTIONS,
      };

    case "done":
    case "thanks":
      return lead(ctx, [text("You're most welcome! It was lovely chatting with you 💕")]);

    case "expert":
      return lead(ctx, [text("Of course! Our skin experts are available on WhatsApp to help you personally 💬")]);

    case "later":
      return {
        messages: [
          text("No problem at all! 😊 Whenever you're ready, our skin experts are just one tap away on WhatsApp."),
          { type: "whatsapp", href: whatsappLink(ctx) },
        ],
        replies: [MENU],
      };

    case "lead-saved":
      return {
        messages: [
          text(`Thank you! 🎉 Our skin expert will message you on **WhatsApp** shortly with your personalised routine and **10% OFF** code.`),
          text("Don't want to wait? Start the chat right now 👇"),
          { type: "whatsapp", href: whatsappLink(ctx) },
        ],
        replies: [MENU, RESTART],
      };

    case "fallback":
    default:
      if (ctx.leadPhone) {
        return lead(ctx, [text("Hmm, that's a great question, and our skin expert can answer it best 🙂")]);
      }
      return {
        messages: [
          text("Hmm, I'm not 100% sure about that one 🤔 But I want to make sure you get the right answer!"),
          text("Share your WhatsApp number below and our **skin expert** will personally help you with this 💬"),
        ],
        mode: "phone",
        replies: [{ label: "Ask something else", action: "menu" }],
      };
  }
}

// ── Understanding typed messages (simple keyword matching) ───

const INTENTS = [
  { action: "acne", keywords: ["acne", "pimple", "breakout", "zit", "dark spot", "spots", "pigment", "marks", "blemish", "scar", "niacinamide"] },
  { action: "skin:oily", keywords: ["oily", "greasy", "oil"] },
  { action: "skin:dry", keywords: ["dry", "flaky", "dehydrated"] },
  { action: "skin:combination", keywords: ["combination", "combo", "t-zone"] },
  { action: "skin:sensitive", keywords: ["sensitive", "redness", "irritat", "rash", "itch"] },
  { action: "skin-type", keywords: ["skin type", "suit", "recommend", "which product", "best product", "moisturi", "serum", "glow", "dull", "bright", "vitamin c"] },
  { action: "routine", keywords: ["routine", "start", "steps", "morning", "night", "how to use", "beginner", "regimen", "apply"] },
  { action: "shipping", keywords: ["ship", "deliver", "cod", "cash", "return", "refund", "exchange", "track", "order", "dispatch"] },
  { action: "safe", keywords: ["safe", "natural", "chemical", "paraben", "cruelty", "vegan", "pregnan", "side effect", "ingredient", "allerg"] },
  { action: "price", keywords: ["price", "cost", "discount", "offer", "coupon", "code", "sale", "cheap", "expensive", "how much"] },
  { action: "expert", keywords: ["human", "agent", "expert", "talk", "call", "whatsapp", "contact", "dermat", "doctor", "someone"] },
  { action: "thanks", keywords: ["thank", "thanks", "thx", "great", "awesome", "bye"] },
  { action: "greeting", keywords: ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening"] },
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function matchIntent(input) {
  const msg = ` ${input.toLowerCase()} `;
  let best = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const score = intent.keywords.reduce(
      // Short keywords ("hi", "cod") must be whole words, so "highly" or "code" don't match.
      (n, kw) => n + (new RegExp(`(^|[^a-z])${escape(kw)}${kw.length <= 3 ? "(?![a-z])" : ""}`).test(msg) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = intent.action;
      bestScore = score;
    }
  }
  return best || "fallback";
}

// ── Phone numbers & WhatsApp ─────────────────────────────────

export function validatePhone(raw, country) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith(country.dial) && digits.length > Math.max(...country.lengths)) {
    digits = digits.slice(country.dial.length);
  }
  digits = digits.replace(/^0+/, "");
  if (!digits) return { error: "Please enter your mobile number." };
  const validLength = country.lengths.includes(digits.length);
  if (!validLength || (country.pattern && !country.pattern.test(digits))) {
    return {
      error:
        country.code === "IN"
          ? "Please enter a valid 10-digit mobile number."
          : `Please enter a valid ${country.lengths[0]}-digit number.`,
    };
  }
  const pretty =
    digits.length === 10
      ? `${digits.slice(0, 5)} ${digits.slice(5)}`
      : `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  return { phone: `+${country.dial} ${pretty}` };
}

// True when a typed message is basically just a phone number.
export function looksLikePhone(input) {
  const digits = input.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 13 && /^[\d\s+()-]+$/.test(input.trim());
}

export function whatsappLink(ctx) {
  const lines = [
    `Hi ${BRAND.fullName}! 👋 I was chatting with ${BRAND.assistantName} on your website and I'd love a personalised skincare routine.`,
  ];
  if (ctx.skinType) lines.push(`My skin type: ${ctx.skinType}`);
  if (ctx.topics.length) lines.push(`I asked about: ${ctx.topics.map((t) => TOPIC_NAMES[t]).join(", ")}`);
  if (ctx.leadPhone) lines.push(`My number: ${ctx.leadPhone}`);
  const message = encodeURIComponent(lines.join("\n"));
  return BRAND.whatsappNumber
    ? `https://wa.me/${BRAND.whatsappNumber}?text=${message}`
    : `https://wa.me/?text=${message}`;
}

export const ROUTINE = [
  {
    title: "☀️ Morning",
    steps: [
      { step: "Cleanse", product: "Gentle Foaming Cleanser" },
      { step: "Treat", product: "Vitamin C Glow Serum" },
      { step: "Protect", product: "Hydra Barrier Moisturiser + SPF 50" },
    ],
  },
  {
    title: "🌙 Night",
    steps: [
      { step: "Cleanse", product: "Gentle Foaming Cleanser" },
      { step: "Treat", product: "Niacinamide 10% Serum" },
      { step: "Repair", product: "Hydra Barrier Moisturiser" },
    ],
  },
];

export { PRODUCTS };
