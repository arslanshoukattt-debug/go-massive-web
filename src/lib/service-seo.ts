// Search layer for the service pages. Each entry names the phrase the page
// is built to rank for (from Google Ads Keyword Planner, US, Dec 2026), the
// title and description shown in results, an answer-first summary that
// search engines and AI assistants can quote, and service-specific FAQs.
//
// Content rules still apply here: approved figures only (7+ years, 50+
// brands, 200+ accounts, $200M+ revenue managed, 92% retention), no
// guarantees, no invented prices or timelines.

export type ServiceSeo = {
  /** Primary search phrase. Rendered as the H1 kicker. */
  keyword: string;
  /** Under 47 characters: " | Go Massive" is appended. */
  title: string;
  /** About 140–155 characters. */
  description: string;
  /** A question buyers search, used as the summary H2. */
  question: string;
  /** Answer-first summary: two short paragraphs. */
  summary: [string, string];
  faqs: [string, string][];
  /** Blog category prefix used to pull related guides. */
  guidePlatform?: "Amazon" | "Walmart" | "eBay" | "Shopify";
};

export const serviceSeo: Record<string, ServiceSeo> = {
  "amazon-account-management": {
    keyword: "Amazon account management services",
    title: "Amazon Account Management Services & Agency",
    description:
      "Full-service Amazon account management: listings, advertising, inventory and account health run by one accountable team. 200+ accounts managed.",
    question: "What does an Amazon account management agency do?",
    summary: [
      "An Amazon account management agency runs the day-to-day work of a Seller Central or Vendor Central account: listings and catalogue, advertising, inventory planning, account health and reporting. Go Massive takes that work on as one accountable team, so a pricing, stock or advertising decision is made with the rest of the account in view.",
      "We have spent 7+ years on marketplace operations and managed 200+ accounts across Amazon and other channels. Engagements combine a soft operating fee with profit share, so our return depends on profitable growth, not on billed hours.",
    ],
    faqs: [
      [
        "What is included in Amazon account management?",
        "Typically catalogue and listing management, advertising management, inventory and replenishment coordination, account-health monitoring, support cases and a regular commercial review. We agree the exact scope in writing before work starts, so you know which tasks we own and which stay with your team.",
      ],
      [
        "Do you work with Seller Central and Vendor Central?",
        "Yes. The work differs: sellers control pricing, fulfilment and inventory directly, while vendors work through purchase orders and Amazon retail. We review your model during the growth audit and plan the work around how your account actually operates.",
      ],
      [
        "How is a full-service Amazon agency different from a freelancer?",
        "A freelancer usually covers one discipline, such as PPC or listings. Full-service management connects advertising, catalogue, creative, inventory and account health, so one change does not quietly undo another. You also get named owners and a review cadence rather than a single point of failure.",
      ],
      [
        "How quickly can you take over an account?",
        "Handover starts with access, an audit of open issues and an agreed priority list. Urgent account-health or stock risks are handled first. The full timeline depends on catalogue size and the state of the account, and we set it with you before we start.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "amazon-ppc": {
    keyword: "Amazon advertising & PPC agency",
    title: "Amazon Advertising Agency & PPC Management",
    description:
      "Amazon PPC management run against your margins: Sponsored Products, Brands and Display, search-term control and budget planning by an Amazon Ads partner.",
    question: "What does an Amazon PPC agency do?",
    summary: [
      "An Amazon PPC agency plans, builds and manages Sponsored Products, Sponsored Brands and Sponsored Display campaigns. Go Massive structures campaigns by job (discovering new demand, converting high-intent shoppers and defending branded searches), then manages search terms, bids, budgets and placements against your product margins.",
      "We judge advertising on total account results, not ACoS in isolation. Reporting shows advertising cost of sale (TACoS), new-to-brand demand and where spend is working or being wasted, so every budget change has a commercial reason behind it.",
    ],
    faqs: [
      [
        "What is a good ACoS for Amazon PPC?",
        "It depends on your margin and your goal. Break-even ACoS equals your profit margin before advertising, so a product with a 30% margin breaks even at 30% ACoS. Launches can justify spending above break-even for a period. Mature products usually should not. We set targets per product rather than one number for the account.",
      ],
      [
        "Which Amazon ad types do you manage?",
        "Sponsored Products, Sponsored Brands (including video) and Sponsored Display, with Amazon DSP considered where the account and budget justify it. Each campaign type is given a clear role in the plan rather than run in parallel without one.",
      ],
      [
        "How do you reduce wasted Amazon ad spend?",
        "By reviewing search-term reports regularly, adding negative keywords and products, separating branded from non-branded demand, and moving budget towards terms and products with proven conversion. We also check whether listings and stock can convert the traffic before we buy more of it.",
      ],
      [
        "Do you need a minimum ad budget?",
        "There is no fixed minimum, but the budget has to be large enough to produce data that can guide decisions. We recommend a budget during the audit based on your category, catalogue and goals.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "amazon-listing-optimization": {
    keyword: "Amazon SEO services & listing optimization",
    title: "Amazon SEO Services & Listing Optimization",
    description:
      "Amazon listing optimization and Amazon SEO: keyword research, titles, bullets, backend terms, variations and catalogue fixes that help shoppers find and buy.",
    question: "How does Amazon listing optimization work?",
    summary: [
      "Amazon listing optimization improves how a product is found in Amazon search and how well its detail page converts. Go Massive researches the terms shoppers actually use, then rewrites titles, bullet points, descriptions and backend search terms, and fixes variation structure, attributes and catalogue errors that limit visibility.",
      "Good Amazon SEO is part relevance and part conversion: Amazon rewards listings that sell. That is why we review images, A+ Content, reviews and pricing alongside the copy, and measure results through search visibility, sessions and conversion rate.",
    ],
    faqs: [
      [
        "What ranks a product in Amazon search?",
        "Relevance to the search term (driven by the title, bullets, attributes and backend terms) and performance signals such as click-through rate, conversion rate and sales history. Optimising copy without fixing conversion problems usually gives a limited result.",
      ],
      [
        "Do you rewrite every listing in the catalogue?",
        "We prioritise. Products with the most revenue potential, the biggest visibility gaps or active suppression issues come first. Large catalogues are worked through in planned batches so changes can be measured.",
      ],
      [
        "Can you fix suppressed or broken variation listings?",
        "Yes. Catalogue repair is a core part of this service: missing attributes, incorrect parent-child relationships, merged or split ASINs and listing errors. Some fixes require Seller Support cases, which we prepare and follow up.",
      ],
      [
        "How long before listing changes show results?",
        "Indexing changes can appear within days. Ranking and conversion effects take longer to read reliably because they depend on traffic volume. We compare like-for-like periods and note other changes, such as promotions or stock issues, before drawing conclusions.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "amazon-creative": {
    keyword: "Amazon A+ Content & Brand Store design",
    title: "Amazon A+ Content & Brand Store Design",
    description:
      "Amazon A+ Content, Premium A+, Brand Store and listing image design that answers buying questions and helps shoppers compare your range.",
    question: "What makes Amazon A+ Content and Brand Stores convert?",
    summary: [
      "Amazon A+ Content, product images and Brand Stores are where shoppers decide between you and the alternative. Go Massive designs listing image stacks, A+ and Premium A+ modules and Brand Store pages around the questions buyers ask before they purchase: what it does, how it compares, what is included and why it is worth the price.",
      "Every asset starts with a brief built from reviews, search terms and competitor listings, and is designed to Amazon's specifications for mobile first. Creative is then reviewed against conversion data, not just approved on looks.",
    ],
    faqs: [
      [
        "Do I need Brand Registry for A+ Content?",
        "Yes. A+ Content, Premium A+ and Brand Stores are available to brand owners enrolled in Amazon Brand Registry. If you are not enrolled yet, we can guide you through the requirements before creative work starts.",
      ],
      [
        "What is the difference between A+ and Premium A+ Content?",
        "Premium A+ offers larger, more interactive modules such as video, carousels and hotspots. Eligibility is set by Amazon and has changed over time, so we check what your account can use before planning modules.",
      ],
      [
        "Do you provide photography?",
        "We plan the image stack and brief the shots. Depending on scope, we work from your existing photography, coordinate new shoots or produce graphics and infographic images from product assets.",
      ],
      [
        "How many images should an Amazon listing have?",
        "Use the available image slots with a clear job for each: the main image to Amazon's white-background rules, then benefits, scale, details, comparisons and lifestyle context. A short product video helps where the category supports it.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "amazon-product-launch": {
    keyword: "Amazon product launch services",
    title: "Amazon Product Launch Services",
    description:
      "Amazon product launch services: listings, creative, inventory and a launch advertising plan prepared before day one, then refined from real search data.",
    question: "How do you launch a product on Amazon successfully?",
    summary: [
      "A successful Amazon launch is prepared before the listing goes live. Go Massive builds the keyword plan, listing copy, images and A+ Content, checks inventory and fulfilment readiness, and sets up a launch advertising structure with clear budgets and targets for the first weeks.",
      "After launch, we read search-term, conversion and review data to decide what to improve and where to invest. The aim is a product that earns organic rank on its own, not one that depends permanently on launch spend.",
    ],
    faqs: [
      [
        "How much should I spend on an Amazon product launch?",
        "Launch budgets depend on category competitiveness, price point and how quickly you want to build rank. We plan spend in phases with checkpoints, so investment rises only when listings convert and the data supports it.",
      ],
      [
        "How do you get the first reviews on a new product?",
        "Through Amazon-compliant routes only: programmes such as Amazon Vine where eligible, the Request a Review function and good post-purchase experience. We never use incentivised or manipulated reviews, which put the account at risk.",
      ],
      [
        "Should I launch with FBA or FBM?",
        "Most brands launch with Fulfilment by Amazon for Prime eligibility, but stock levels, product size and margin can make merchant fulfilment or a mixed approach better. We review the numbers with you before deciding.",
      ],
      [
        "Can you relaunch a product that did not sell?",
        "Yes. A relaunch starts by finding out why the first attempt stalled: listing relevance, creative, pricing, reviews or advertising structure. We fix the cause before spending more on traffic.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "amazon-account-health": {
    keyword: "Amazon account health & reinstatement support",
    title: "Amazon Account Health & Reinstatement",
    description:
      "Amazon account health monitoring, policy compliance, suspended listing fixes and appeal support, with documentation and follow-up handled by one team.",
    question: "How do you fix Amazon account health issues?",
    summary: [
      "Amazon account health covers performance metrics, policy compliance and listing issues that can suppress products or put the account at risk. Go Massive monitors the Account Health dashboard, investigates policy warnings and listing removals, gathers the right documentation and prepares clear plans of action and appeals.",
      "We keep a written record of every case, response and deadline so nothing depends on memory. The goal is resolution and prevention: fixing the root cause so the same issue does not return.",
    ],
    faqs: [
      [
        "Can you help with a suspended Amazon account?",
        "Yes. We review the notification, the account history and the evidence available, then prepare a plan of action that addresses the root cause, the corrective steps and the prevention measures. No one can honestly guarantee reinstatement. A clear, evidence-based appeal gives you the best chance.",
      ],
      [
        "What affects the Amazon Account Health Rating?",
        "Policy violations such as intellectual property complaints, product safety and authenticity issues, restricted products and listing policy breaches, alongside performance metrics like order defect rate, late shipment rate and cancellation rate.",
      ],
      [
        "Why was my Amazon listing suppressed or deactivated?",
        "Common causes include missing or invalid attributes, pricing errors, image violations, safety or compliance documentation requests and IP complaints. The listing status and the Account Health dashboard usually show the reason, and the fix depends on which one it is.",
      ],
      [
        "Do you handle Seller Support cases?",
        "Yes. We open, track and escalate cases, keep responses consistent and record outcomes so the history is available if the issue returns.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "google-ads": {
    keyword: "Google Ads & Shopping agency for ecommerce",
    title: "Google Ads & Shopping Agency for Ecommerce",
    description:
      "Google Ads management for ecommerce: Search, Shopping, Performance Max and remarketing run against product margins by a Google Ads Partner agency.",
    question: "What does an ecommerce Google Ads agency do?",
    summary: [
      "An ecommerce Google Ads agency manages Search, Shopping, Performance Max and remarketing campaigns so that ad spend turns into profitable orders. Go Massive reviews the product feed, search queries and landing pages alongside bids and budgets, because Shopping performance often depends more on feed quality than on bidding.",
      "Campaigns are organised around product margins and priorities, with branded and non-branded demand reported separately. You see what spend returns in contribution, not just platform-reported revenue.",
    ],
    faqs: [
      [
        "Do you manage Performance Max campaigns?",
        "Yes. We use Performance Max where it suits the account, with structured asset groups, feed segmentation and brand exclusions, and keep Standard Shopping or Search alongside it where more control is needed.",
      ],
      [
        "Why does my product feed matter for Google Shopping?",
        "Google uses the feed to decide which searches your products appear for. Titles, product types, attributes, GTINs and images all affect relevance and eligibility. Feed fixes are often the fastest way to improve Shopping results.",
      ],
      [
        "How do you measure Google Ads for ecommerce?",
        "We check conversion tracking first, then review return on ad spend by product and campaign, new versus returning customers and contribution after costs. Where Google Analytics and the ad platform disagree, we explain the difference rather than pick the better-looking number.",
      ],
      [
        "Can Google Ads drive Amazon sales?",
        "It can, and Amazon Attribution helps measure it. Whether it is worth doing depends on margin and goals, so we test it deliberately rather than by default.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  "meta-ads": {
    keyword: "Meta ads agency for ecommerce",
    title: "Meta Ads Agency for Ecommerce Brands",
    description:
      "Facebook and Instagram ads for ecommerce brands: a structured creative testing plan, audience strategy and acquisition costs reviewed against margins.",
    question: "What does a Meta ads agency do for ecommerce brands?",
    summary: [
      "A Meta ads agency plans and manages Facebook and Instagram advertising to acquire customers profitably. For ecommerce brands, the main lever is creative: Go Massive runs a structured testing plan across hooks, formats, offers and audiences, and scales what proves itself against your acquisition-cost targets.",
      "We review Meta's reported results against store data and contribution margin, so decisions are based on whether the business is gaining profitable customers, not only on in-platform ROAS.",
    ],
    faqs: [
      [
        "How do you test Meta ad creative?",
        "Each test has one question, such as which hook, format or offer performs best. Variants run with enough budget to read the result. Winners move into scaling campaigns, and the lessons feed the next round of briefs.",
      ],
      [
        "Do you use Advantage+ Shopping campaigns?",
        "Where they suit the account. Advantage+ can scale efficiently once creative and tracking are solid. We keep a share of the budget in structured testing so the account keeps learning what works.",
      ],
      [
        "Why does Meta report different numbers from Shopify?",
        "Attribution windows, view-through conversions, modelled data and tracking limits all cause differences. We set up the Conversions API correctly and compare platform results with store data and blended acquisition costs.",
      ],
      [
        "Do you produce the ad creative?",
        "Creative direction and briefs are part of the service. Production can be handled by our creative team, your in-house team or creators, depending on scope.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  seo: {
    keyword: "Ecommerce SEO agency",
    title: "Ecommerce SEO Agency",
    description:
      "Ecommerce SEO for online stores: technical fixes, keyword research, collection and product-page optimisation, and content that earns organic traffic.",
    question: "What does an ecommerce SEO agency do?",
    summary: [
      "An ecommerce SEO agency grows organic traffic and revenue from search engines. Go Massive fixes technical issues that stop pages being crawled and indexed, maps keywords to collection and product pages, improves on-page content and structured data, and plans articles that answer the questions buyers ask before they purchase.",
      "We also optimise for AI search, so assistants and AI Overviews can understand and cite your pages. Results are measured through Search Console and analytics: visibility, clicks and the revenue organic traffic brings.",
    ],
    faqs: [
      [
        "How long does ecommerce SEO take to work?",
        "Technical fixes can show effects within weeks. Rankings for competitive commercial terms usually take several months of consistent work. We report progress against agreed priority pages and keywords throughout.",
      ],
      [
        "Do you optimise Shopify stores?",
        "Yes. Shopify has specific SEO considerations, including duplicate collection URLs, theme performance, structured data and app bloat. We work within the platform's limits and fix what can be fixed.",
      ],
      [
        "What is AI search optimisation?",
        "Making your site easy for AI assistants and AI Overviews to understand and cite: clear answers near the top of pages, accurate structured data, consistent business information across the web and content that shows real expertise.",
      ],
      [
        "Do you build backlinks?",
        "We earn links through useful content, digital PR and genuine partnerships. We do not buy links or use private blog networks, which put rankings at risk.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  "social-media-management": {
    keyword: "Social media management for ecommerce brands",
    title: "Social Media Management for Ecommerce",
    description:
      "Social media management for ecommerce brands: content calendars, publishing and community management built around products, customers and campaigns.",
    question: "What does social media management include for an ecommerce brand?",
    summary: [
      "Social media management for an ecommerce brand covers planning, creating, publishing and moderating content across channels such as Instagram, TikTok, Facebook and LinkedIn. Go Massive builds a practical calendar around your products, launches, customer questions and campaigns, so organic social supports sales rather than running separately.",
      "Community management keeps comments and messages answered consistently, and monthly reviews show which content builds reach, engagement and traffic to the store.",
    ],
    faqs: [
      [
        "Which platforms do you manage?",
        "Usually Instagram, TikTok, Facebook and LinkedIn, chosen by where your customers are and what your team can sustain. We would rather run two channels well than five inconsistently.",
      ],
      [
        "Do you create the content?",
        "We plan the calendar, write captions and brief or produce the content. Product photography, video and creator content are scoped according to what you already have.",
      ],
      [
        "How does organic social connect to paid ads?",
        "Organic posts test messages and formats cheaply. The best performers become paid creative, and paid campaign insights feed back into the organic calendar.",
      ],
    ],
  },
  "creative-direction": {
    keyword: "Ecommerce creative direction & ad creative",
    title: "Ecommerce Creative Direction & Ad Creative",
    description:
      "Creative direction for ecommerce brands: briefs, product messaging and visual direction for ads, marketplaces and stores, consistent in every placement.",
    question: "What does creative direction mean for an ecommerce brand?",
    summary: [
      "Creative direction sets what a brand says and how it looks wherever customers meet it: ads, Amazon listings, the website and social. Go Massive turns customer research, reviews and search data into product messaging and creative briefs, then directs assets that stay consistent while fitting each placement's format and rules.",
      "Because the same team sees ad, marketplace and store performance, creative decisions are tested against conversion data rather than taste alone.",
    ],
    faqs: [
      [
        "What is included in a creative brief?",
        "The audience, the problem the product solves, the key message and proof points, required formats and specifications, mandatory elements and how the asset will be judged.",
      ],
      [
        "Can you work with our in-house designers?",
        "Yes. We often direct briefs and review work while your team or freelancers produce the assets.",
      ],
      [
        "How do you keep creative consistent across Amazon and paid social?",
        "A shared messaging framework and visual rules, adapted per placement. Amazon images follow marketplace requirements, while social ads use hooks and formats suited to the feed.",
      ],
    ],
  },
  "email-marketing": {
    keyword: "Ecommerce email marketing & Klaviyo agency",
    title: "Ecommerce Email Marketing & Klaviyo Agency",
    description:
      "Ecommerce email marketing and Klaviyo flows: welcome, abandoned cart, post-purchase and win-back journeys, plus campaigns that drive repeat orders.",
    question: "What does an ecommerce email marketing agency do?",
    summary: [
      "An ecommerce email marketing agency builds the automated flows and campaigns that turn first-time buyers into repeat customers. Go Massive sets up and improves welcome series, browse and cart abandonment, post-purchase, replenishment and win-back flows, usually in Klaviyo, and plans campaigns around launches and the trading calendar.",
      "Segmentation, deliverability and testing are part of the work. We report revenue per recipient and the share of store revenue that email and SMS drive, so retention is measured as clearly as acquisition.",
    ],
    faqs: [
      [
        "Which email flows should an ecommerce store have first?",
        "Welcome series, abandoned cart, browse abandonment and post-purchase flows usually come first, because they reach shoppers at high-intent moments. Win-back and replenishment flows follow once the basics perform.",
      ],
      [
        "Do you work with Klaviyo?",
        "Yes, Klaviyo is the platform we use most for ecommerce. We can also work with other email platforms depending on your stack.",
      ],
      [
        "How do you protect email deliverability?",
        "Authenticated sending domains (SPF, DKIM and DMARC), list hygiene, engagement-based segmentation and sensible sending volumes. Deliverability problems are checked before any campaign scaling.",
      ],
      [
        "Do you also run SMS marketing?",
        "Where it fits your audience and consent setup. SMS works best for time-sensitive messages and should complement email, not repeat it.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  "shopify-management": {
    keyword: "Shopify agency for store management & growth",
    title: "Shopify Agency for Store Management & Growth",
    description:
      "Shopify agency for day-to-day store management: product updates, collections, merchandising, apps and conversion checks that keep your store selling.",
    question: "What does a Shopify management agency do?",
    summary: [
      "A Shopify management agency runs the ongoing work of an online store so your team can focus on the business. Go Massive handles product uploads and updates, collections and merchandising, promotions, app and theme maintenance, and regular checks on site speed, checkout and conversion.",
      "Because the same team can run marketplaces and advertising, store changes are coordinated with campaigns, stock and launches rather than handled in isolation.",
    ],
    faqs: [
      [
        "What is the difference between Shopify management and development?",
        "Management is ongoing operation: catalogue, merchandising, promotions and store health. Development is project work: theme builds, custom sections and new functionality. Many brands need both at different times.",
      ],
      [
        "Do you work with Shopify Plus?",
        "Yes. We work with standard Shopify and Shopify Plus stores, including Plus features such as checkout customisation and automation where the account has them.",
      ],
      [
        "Can you improve my Shopify conversion rate?",
        "We review product pages, navigation, speed, trust signals and checkout, then prioritise fixes by likely impact and test where traffic allows. Conversion work is part of ongoing management, not a one-off audit.",
      ],
      [
        "Can you sync Shopify with Amazon and other marketplaces?",
        "Yes. We plan inventory and catalogue connections between Shopify and marketplaces so stock, pricing and product data stay consistent across channels.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  "shopify-development": {
    keyword: "Shopify development agency",
    title: "Shopify Development Agency",
    description:
      "Shopify development agency: theme design and builds, custom sections, product page and navigation improvements, and migrations, built for speed.",
    question: "What does a Shopify development agency build?",
    summary: [
      "A Shopify development agency designs and builds the store itself: themes, page templates, custom sections, integrations and migrations. Go Massive builds stores around how customers shop, with clear navigation, product pages that answer buying questions and mobile layouts that load fast.",
      "Builds are planned with SEO and tracking in place from the start, including redirects, structured data and analytics events, so a new store launches without losing search visibility or measurement.",
    ],
    faqs: [
      [
        "Do you build custom Shopify themes?",
        "We build on a well-supported theme or create custom sections and templates, depending on what your brand needs. Custom work is used where it improves the buying experience, not by default.",
      ],
      [
        "Can you migrate my store to Shopify?",
        "Yes. Migrations cover products, customers, order history where needed, URL redirects and SEO checks, so existing rankings and links are protected.",
      ],
      [
        "Will a redesign affect my SEO?",
        "It can if URLs, content or internal links change without planning. We map redirects, keep valuable content and check indexing after launch.",
      ],
      [
        "Do you provide support after launch?",
        "Yes. Post-launch support and ongoing development can continue through our Shopify management service.",
      ],
    ],
    guidePlatform: "Shopify",
  },
  walmart: {
    keyword: "Walmart marketplace agency",
    title: "Walmart Marketplace Agency & Account Management",
    description:
      "Walmart marketplace agency: Seller Center setup, item listings, WFS planning, Walmart advertising and account management for brands expanding beyond Amazon.",
    question: "What does a Walmart marketplace agency do?",
    summary: [
      "A Walmart marketplace agency helps brands set up, list and grow on Walmart.com. Go Massive assesses product fit and fulfilment options, prepares Seller Center item setup and content, plans Walmart Fulfillment Services (WFS) inbound shipments, and manages Walmart Sponsored Search advertising and day-to-day account operations.",
      "Most brands come to Walmart from Amazon. We plan the expansion so pricing, inventory and content work across both marketplaces instead of competing with each other.",
    ],
    faqs: [
      [
        "How do I start selling on Walmart Marketplace?",
        "You apply through Walmart Seller Center. Walmart checks business verification, eligibility for your business's country and your ecommerce track record, and its requirements change over time. We help prepare the application, item setup and fulfilment plan.",
      ],
      [
        "Should I use Walmart Fulfillment Services (WFS)?",
        "WFS can improve delivery speed and visibility for suitable products, but fees and inventory requirements need checking per SKU. We compare WFS and seller fulfilment by product before committing stock.",
      ],
      [
        "Do you manage Walmart advertising?",
        "Yes. We manage Walmart Sponsored Search campaigns alongside listing quality and fulfilment, since content and delivery speed both influence results.",
      ],
      [
        "Can you manage Walmart alongside Amazon?",
        "Yes, and it is usually the better setup. One team keeps pricing, stock allocation and content consistent across both marketplaces.",
      ],
    ],
    guidePlatform: "Walmart",
  },
  "tiktok-shop": {
    keyword: "TikTok Shop agency",
    title: "TikTok Shop Agency for Ecommerce Brands",
    description:
      "TikTok Shop agency for brands: shop setup, product listings, affiliate creator programmes, content planning and order workflows ready for demand.",
    question: "What does a TikTok Shop agency do?",
    summary: [
      "A TikTok Shop agency sets up and grows a brand's store inside TikTok. Go Massive handles shop setup and product listings, plans shoppable content, builds affiliate creator programmes and puts stock, order and customer-service workflows in place, so demand from a video that takes off can actually be fulfilled.",
      "We connect TikTok Shop to your wider operation, including inventory shared with Amazon or Shopify, so a new channel adds revenue without creating stock or service problems.",
    ],
    faqs: [
      [
        "How do brands grow on TikTok Shop?",
        "Mainly through creator affiliate programmes, shoppable videos, LIVE shopping and TikTok Shop ads. Product fit, pricing and sampling to creators matter as much as the content itself.",
      ],
      [
        "Do you work with TikTok creators and affiliates?",
        "Yes. We set commission structures, find and contact creators, manage samples and track which creators drive sales.",
      ],
      [
        "Is TikTok Shop right for my products?",
        "Products that demonstrate well on video and sit at accessible price points usually perform best. We review your range, margins and fulfilment before recommending a launch.",
      ],
    ],
  },
  ebay: {
    keyword: "eBay agency for wholesale & white label",
    title: "eBay Agency for Wholesale & White Label",
    description:
      "eBay agency for wholesale and white-label sellers: product selection, listings, pricing, promoted listings and store operations run by one team.",
    question: "What does an eBay management agency do?",
    summary: [
      "An eBay management agency runs product listings, pricing, promotions and store operations on eBay. Go Massive supports wholesale and white-label ranges with product selection, listing creation, catalogue organisation, Promoted Listings and the order, return and customer-service workflows that protect seller performance.",
      "Pricing decisions are based on sold-listing data and a margin floor for every SKU, so the channel grows without giving margin away.",
    ],
    faqs: [
      [
        "Do you manage eBay Promoted Listings?",
        "Yes. We choose between general and priority strategies per SKU based on fees, margin and competition, and review ad rates regularly.",
      ],
      [
        "How do you price products on eBay?",
        "We start from recent sold listings rather than active asking prices, set a margin floor that covers fees and shipping, then use offers, bundles and promotions within those limits.",
      ],
      [
        "Can you help protect eBay seller performance?",
        "Yes. Clear workflows for cancellations, returns and item-not-received cases protect your seller level and defect rate.",
      ],
    ],
    guidePlatform: "eBay",
  },
  temu: {
    keyword: "Temu seller management",
    title: "Temu Seller Management Agency",
    description:
      "Temu seller management for brands: assess margins and product fit, prepare the catalogue and run listings, pricing and order operations on Temu.",
    question: "Should my brand sell on Temu?",
    summary: [
      "Temu can add volume, but its pricing model and fulfilment requirements do not suit every product. Go Massive starts by assessing whether your products, margins and capacity fit Temu, then prepares the catalogue, listings and operating plan before you commit more stock or budget.",
      "Once live, we manage listings, pricing reviews, order and label workflows and performance tracking, and coordinate Temu with your other channels so price and stock stay under control.",
    ],
    faqs: [
      [
        "How does selling on Temu work for brands?",
        "Temu offers different seller models, including local seller programmes where you fulfil orders from your own stock. Requirements, fees and pricing control differ by model and region, so we review the current terms with you before onboarding.",
      ],
      [
        "Will selling on Temu hurt my pricing on other channels?",
        "It can if pricing is not planned. We set price and range rules across channels, sometimes using a dedicated range for Temu, to protect your main marketplaces.",
      ],
      [
        "Can you manage Temu orders and shipping labels?",
        "Yes. Order processing and label workflows are part of day-to-day Temu operations, set up so orders ship on time and performance stays healthy.",
      ],
    ],
  },
  "amazon-consulting": {
    keyword: "Amazon consultant & consulting agency",
    title: "Amazon Consultant & Consulting Agency",
    description:
      "Hire Amazon consultants who also do the work: expert account audit, growth strategy and full account management from Amazon experts. 200+ accounts managed.",
    question: "What does an Amazon consultant do?",
    summary: [
      "An Amazon consultant reviews how a brand sells on Amazon and recommends what to change: advertising structure, listings, pricing, inventory, account health and growth strategy. Go Massive gives you that same expert diagnosis and then goes further. Our team runs the account and executes the plan, so recommendations become results instead of a slide deck.",
      "Our strategists are operators with 7+ years of marketplace experience and 200+ accounts under management. Strategy and consulting are the first stage of every management engagement, not a separate product, so the people who make the plan are accountable for delivering it.",
    ],
    faqs: [
      [
        "Should I hire an Amazon consultant or an Amazon agency?",
        "A consultant tells you what to change, and your team still has to do it. An agency like Go Massive gives you the same expert strategy plus a team that executes it and is accountable for the results. If you lack the capacity to act on advice, an agency is usually the better choice.",
      ],
      [
        "Do you offer standalone Amazon consulting?",
        "No. Our consulting work is the start of a full management engagement. We audit the account, build the strategy and then run the account to deliver it.",
      ],
      [
        "What does your Amazon account audit cover?",
        "Advertising structure and waste, search-term coverage, listing and content quality, catalogue and variation setup, pricing and Buy Box, inventory position and account-health risks. Findings are ranked by commercial impact, and each action has an owner.",
      ],
      [
        "How is it priced?",
        "Strategy is included in the management engagement, which combines a soft operating fee with profit share. Scope and terms are agreed in writing after the growth audit.",
      ],
    ],
    guidePlatform: "Amazon",
  },
  "walmart-returns": {
    keyword: "Walmart returns management for sellers",
    title: "Walmart Seller Returns Management",
    description:
      "Walmart returns management within full account management: return settings and automation rules, refunds, cases and fixes that cut repeat returns.",
    question: "How should Walmart sellers manage returns?",
    summary: [
      "Walmart sellers manage returns through Seller Center: return settings and return centres, rules for refunds with or without the item coming back, timely refunds and responses to customer cases. Go Massive runs that workflow as part of full Walmart account management and sets the rules so routine returns resolve automatically.",
      "Handling returns is only half the job. Because the same team manages your listings, fulfilment and advertising, we can trace returns to their causes, such as listing, sizing, packaging or quality problems, and fix them so the same returns stop coming back.",
    ],
    faqs: [
      [
        "Is Walmart returns management a standalone service?",
        "No. We handle returns as part of full Walmart account management, alongside listings, advertising, fulfilment and account health. Returns are linked to all of these, so one team manages them together.",
      ],
      [
        "Can Walmart seller returns be automated?",
        "Much of it can. Seller Center return settings, return centre routing and returnless refund rules handle routine returns without manual work. People are still needed for exceptions, disputes and fixing the causes of returns.",
      ],
      [
        "What is a returnless refund on Walmart?",
        "It is a refund issued without the customer sending the item back. It makes sense when return shipping and handling would cost more than the item is worth. We set the thresholds by product value and shipping cost.",
      ],
      [
        "How do returns work with Walmart Fulfillment Services (WFS)?",
        "For WFS orders, Walmart handles the customer return. Sellers still need to watch return rates, reasons and the condition of returned stock. For seller-fulfilled orders, your return settings and return centre apply.",
      ],
    ],
    guidePlatform: "Walmart",
  },
};

export function serviceTitle(slug: string, fallback: string) {
  const seo = serviceSeo[slug];
  return `${seo ? seo.title : fallback} | Go Massive`;
}
