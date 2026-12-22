# Velora Skin: chatbot demo

A one-page skincare website with a chatbot in the bottom-right corner. It runs entirely in the browser,
with no backend and no API keys. The answers are pre-written, and the chat ends by collecting the
visitor's WhatsApp number and handing them over to WhatsApp.

Built with Next.js 16 (App Router, JavaScript), Tailwind CSS 4, `motion` for animations and
`lucide-react` for icons.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Rebrand it for a client

| What to change | File |
| --- | --- |
| Brand name, assistant name, currency, WhatsApp number, products and prices | `lib/brand.js` |
| Questions, answers, quick-reply buttons and keywords for typed questions | `lib/chat-script.js` |
| Website sections and text | `app/page.js` |
| Colours and fonts | `app/globals.css`, `app/layout.js` |

### WhatsApp number

Set the client's number (country code + number, digits only, e.g. `919812345678`) in one of two places:

- `whatsappNumber` in `lib/brand.js`, or
- the `NEXT_PUBLIC_WHATSAPP_NUMBER` environment variable in Vercel (Project → Settings → Environment
  Variables), then redeploy.

If no number is set, "Continue on WhatsApp" opens WhatsApp with the message ready and lets the visitor
choose who to send it to.

## How the chat works

1. A greeting bubble pops up after 2.5 seconds. Clicking it or the round button opens the chat.
2. The assistant greets the visitor and offers 4 questions as buttons: skin type, routine, acne and dark
   spots, shipping and returns. "Skin type" asks a follow-up question (oily, dry, combination,
   sensitive, not sure).
3. After each answer it offers the remaining questions plus "That's all, thanks".
4. At the end, or whenever a typed question isn't understood, it asks for the visitor's WhatsApp
   number, checks it, and shows a "Continue on WhatsApp" button with a pre-filled message.

Typed questions are matched by simple keywords (see `INTENTS` in `lib/chat-script.js`).

Because there is no backend, numbers are only saved in the visitor's own browser
(`localStorage` key `chat-demo-leads`). Connecting a real lead store (Google Sheet, CRM, WhatsApp
Business API) is the next step when this goes to production.

## Deploy to Vercel

```bash
npx vercel login
npx vercel --prod
```

You can also push this folder to GitHub and import it at https://vercel.com/new. No settings are needed.
