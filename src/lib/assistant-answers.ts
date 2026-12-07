/* The website chat's set answers. No AI: each topic has a fixed answer,
 * the words that bring it up when a visitor types a question, and the
 * follow-up buttons shown after it. Edit the wording here; keep every
 * claim to what the site already says. */

export type TopicId =
  | "services" | "amazon" | "ads" | "store" | "marketplaces"
  | "pricing" | "how" | "results" | "team" | "start";

export type Topic = {
  id: TopicId;
  chip: string; // button label
  question: string; // shown as the visitor's message when the button is tapped
  keywords: string[];
  answer: string;
  next: (TopicId | "book" | "lead")[];
};

const SITE = "https://www.go-massive.com";

export const topics: Topic[] = [
  {
    id: "services",
    chip: "Our services",
    question: "What services do you offer?",
    keywords: ["service", "offer", "what do you do", "help with", "provide", "capabilit"],
    answer: `We cover four areas, run by one team:
• Amazon growth: account management, PPC, listings and catalogue, A+ content, product launches and account health
• Performance marketing: Google Ads, Meta Ads, SEO and social media
• Creative and retention: creative direction and email marketing
• Commerce and expansion: Shopify, Walmart, TikTok Shop, eBay and Temu
All services: ${SITE}/services`,
    next: ["amazon", "ads", "store", "pricing"],
  },
  {
    id: "amazon",
    chip: "Amazon",
    question: "How do you help on Amazon?",
    keywords: ["amazon", "ppc", "listing", "a+", "seller central", "vendor", "fba", "account health", "launch", "catalog", "catalogue", "sponsored"],
    answer: `Amazon is the core of what we do. One team runs the whole marketplace operation: account management, PPC run against your margins, listings and catalogue, A+ content and Brand Stores, product launches, and account health.
Amazon account management: ${SITE}/services/amazon-account-management`,
    next: ["results", "pricing", "book"],
  },
  {
    id: "ads",
    chip: "Google & Meta ads",
    question: "Do you run Google and Meta ads?",
    keywords: ["google", "meta", "facebook", "instagram", "ads", "advertis", "paid", "seo", "social", "tiktok ads", "campaign"],
    answer: `Yes. We run Google Ads and Meta Ads with creative testing and budgets set against your margins, plus SEO and social media management.
Google Ads: ${SITE}/services/google-ads
Meta Ads: ${SITE}/services/meta-ads`,
    next: ["how", "pricing", "book"],
  },
  {
    id: "store",
    chip: "Shopify & email",
    question: "Can you help with our Shopify store?",
    keywords: ["shopify", "website", "store", "dtc", "d2c", "email", "klaviyo", "retention", "conversion"],
    answer: `Yes. We build and manage Shopify stores, fix what stops visitors buying, and run email marketing (including Klaviyo) that brings customers back.
Shopify development: ${SITE}/services/shopify-development
Email marketing: ${SITE}/services/email-marketing`,
    next: ["services", "pricing", "book"],
  },
  {
    id: "marketplaces",
    chip: "Other marketplaces",
    question: "Which marketplaces do you work on?",
    keywords: ["walmart", "tiktok", "ebay", "temu", "marketplace", "expand", "new channel", "platform", "channels"],
    answer: `Amazon, Walmart, TikTok Shop, eBay and Temu. Before expanding to a new marketplace we look at the costs and product fit, so a new channel adds profit rather than just work.
Commerce and expansion: ${SITE}/services#commerce-expansion`,
    next: ["services", "pricing", "book"],
  },
  {
    id: "pricing",
    chip: "Pricing",
    question: "How does your pricing work?",
    keywords: ["price", "pricing", "cost", "fee", "charge", "how much", "budget", "retainer", "commission", "profit share", "rate", "expensive", "cheap"],
    answer: `We don’t have a fixed price list. Our model is modest operating fees plus an agreed share of profitable growth, so we do well only when you do. The baseline and how profit is measured are agreed up front.
The exact fee depends on your channels, catalogue and scope, and we set it together on a free 30-minute call.`,
    next: ["book", "how", "lead"],
  },
  {
    id: "how",
    chip: "How we work",
    question: "How do you work with brands?",
    keywords: ["how do you work", "process", "how it works", "onboard", "start", "first step", "work with", "approach", "report", "communicat"],
    answer: `It starts with a free 30-minute call about your brand. If we’re a fit, we look at your margins, demand and operations, agree the plan and how profitable growth will be measured. Then our own team runs the work day to day, and every report says what changed, what worked and what we recommend next.
More about us: ${SITE}/about`,
    next: ["pricing", "results", "book"],
  },
  {
    id: "results",
    chip: "Results",
    question: "What results have you delivered?",
    keywords: ["result", "case stud", "client", "example", "portfolio", "proof", "success", "brands you", "worked with", "review"],
    answer: `A few examples:
• Wellnesse: Amazon revenue up 2.4x in six months
• Hot Star Honey: marketplace sales up 700% after fixing the catalogue
• Hallowood Furniture: monthly sales more than 4x after a marketplace rebuild
• Bigfoot Bushcraft: a new product grew sales 300% in its first season
• A food and beverage brand: sales up 250% with TACoS held at 15%
All case studies: ${SITE}/case-studies`,
    next: ["how", "pricing", "book"],
  },
  {
    id: "team",
    chip: "About Go Massive",
    question: "Who is Go Massive?",
    keywords: ["who are you", "about", "team", "agency", "located", "where are you", "office", "austin", "lahore", "outsourc", "in-house", "experience", "how many"],
    answer: `Go Massive is an ecommerce growth team for brand owners and manufacturers, based in Austin, Texas and Lahore, Pakistan. Our own team does the work: we don’t hand your account to outside suppliers. So far: 50+ brands managed, 200+ accounts, $200M+ revenue managed and 92% average client retention.
About us: ${SITE}/about`,
    next: ["services", "results", "book"],
  },
  {
    id: "start",
    chip: "Talk to the team",
    question: "How can I talk to someone?",
    keywords: ["talk", "call", "meeting", "book", "consult", "contact", "speak", "human", "person", "phone", "whatsapp", "email", "reach", "demo", "audit", "hire"],
    answer: `The quickest ways to reach the team: book a free 30-minute call, message us on WhatsApp, or email us. You can also leave your details here and we’ll get back to you.`,
    next: ["book", "lead"],
  },
];

export const startChips: TopicId[] = ["services", "pricing", "how", "results"];

export const NO_MATCH = "I don’t have a set answer for that one, but the team does. You can reach them directly, or leave your details and we’ll get back to you.";

const GREETINGS = /^(hi|hello|hey|salam|assalam|good (morning|afternoon|evening))\b/;
export const GREETING_REPLY = "Hello! What would you like to know? Pick a topic below or type your question.";

/* Best topic for a typed question: the one whose keywords match most. */
export function matchTopic(input: string): Topic | "greeting" | null {
  const q = input.toLowerCase();
  let best: Topic | null = null;
  let score = 0;
  for (const t of topics) {
    const s = t.keywords.reduce((n, k) => n + (q.includes(k) ? k.length : 0), 0);
    if (s > score) { best = t; score = s; }
  }
  if (best) return best;
  return GREETINGS.test(q.trim()) ? "greeting" : null;
}
