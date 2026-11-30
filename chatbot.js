/* GENOVA AI Studio chat widget.
   No AI API or server needed: answers come from the knowledge base below,
   and leads are emailed to the GENOVA inbox. */
(function () {
  "use strict";
  var LEAD_EMAIL = "hello@genovaaistudio.com";
  var STORE = "genova-chat-v2";
  var GREETING =
    "Vanakkam! 👋 I'm the GENOVA assistant. Ask me about our Website + AI Chatbot offer, services or pricing. English or Tanglish, both ok!";

  var css =
    ".gc-btn{position:fixed;right:20px;bottom:20px;z-index:9998;width:60px;height:60px;border-radius:50%;border:1px solid rgba(242,240,239,.18);background:#800020;color:#F2F0EF;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 0 rgba(128,0,32,.6);animation:gcPulse 2.8s infinite;transition:transform .3s cubic-bezier(.16,1,.3,1)}" +
    ".gc-btn:hover{transform:scale(1.06)}.gc-btn svg{width:26px;height:26px}" +
    "@keyframes gcPulse{0%{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 0 rgba(128,0,32,.55)}70%{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 16px rgba(128,0,32,0)}100%{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 0 rgba(128,0,32,0)}}" +
    ".gc-tip{position:fixed;right:90px;bottom:32px;z-index:9998;background:#29292E;color:#F2F0EF;font:500 14px/1.3 Manrope,system-ui,sans-serif;padding:10px 14px;border-radius:12px;border:1px solid rgba(242,240,239,.12);box-shadow:0 8px 24px rgba(0,0,0,.4);cursor:pointer;opacity:0;transform:translateY(6px);transition:opacity .4s,transform .4s;pointer-events:none}" +
    ".gc-tip.on{opacity:1;transform:none;pointer-events:auto}" +
    ".gc-panel{position:fixed;right:20px;bottom:92px;z-index:9999;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 120px);display:flex;flex-direction:column;background:#0B0B0D;color:#F2F0EF;border:1px solid rgba(242,240,239,.14);border-radius:18px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);font:400 15px/1.5 Manrope,system-ui,sans-serif;opacity:0;transform:translateY(14px) scale(.98);pointer-events:none;transition:opacity .3s,transform .35s cubic-bezier(.16,1,.3,1)}" +
    ".gc-panel.open{opacity:1;transform:none;pointer-events:auto}" +
    ".gc-head{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#29292E,#16161A);border-bottom:1px solid rgba(242,240,239,.1)}" +
    ".gc-av{width:38px;height:38px;border-radius:10px;background:#0B0B0D;border:1px solid rgba(242,240,239,.14);display:flex;align-items:center;justify-content:center;flex:none}.gc-av img{width:26px;height:26px}" +
    ".gc-title{font-weight:700;font-size:15px;letter-spacing:.02em}.gc-sub{font:400 11px 'DM Mono',monospace;letter-spacing:.12em;color:#A9A9AF;text-transform:uppercase;display:flex;align-items:center;gap:6px}" +
    ".gc-sub i{width:7px;height:7px;border-radius:50%;background:#3ccf6e;display:inline-block}" +
    ".gc-x{margin-left:auto;background:none;border:0;color:#A9A9AF;cursor:pointer;padding:6px;border-radius:8px}.gc-x:hover{color:#F2F0EF;background:rgba(242,240,239,.08)}.gc-x svg{width:18px;height:18px;display:block}" +
    ".gc-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:#29292E transparent}" +
    ".gc-m{max-width:85%;padding:10px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;animation:gcIn .3s ease}" +
    "@keyframes gcIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
    ".gc-m.bot{align-self:flex-start;background:#29292E;border-bottom-left-radius:4px}" +
    ".gc-m.me{align-self:flex-end;background:#800020;border-bottom-right-radius:4px}" +
    ".gc-m.err{align-self:center;background:none;color:#A9A9AF;font-size:13px;text-align:center}" +
    ".gc-dots{display:inline-flex;gap:4px}.gc-dots b{width:6px;height:6px;border-radius:50%;background:#A9A9AF;animation:gcB 1.2s infinite}.gc-dots b:nth-child(2){animation-delay:.15s}.gc-dots b:nth-child(3){animation-delay:.3s}" +
    "@keyframes gcB{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}" +
    ".gc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}" +
    ".gc-chip{background:none;border:1px solid rgba(242,240,239,.2);color:#F2F0EF;border-radius:999px;padding:6px 12px;font:500 13px Manrope,system-ui,sans-serif;cursor:pointer}.gc-chip:hover{border-color:#800020;background:rgba(128,0,32,.18)}" +
    ".gc-form{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch;gap:8px;margin:0;padding:12px;border-top:1px solid rgba(242,240,239,.1);background:#0B0B0D}" +
    ".gc-in{flex:1;min-width:0;background:#29292E;border:1px solid transparent;color:#F2F0EF;border-radius:12px;padding:11px 13px;font:400 16px Manrope,system-ui,sans-serif;outline:none;resize:none;max-height:100px}.gc-in:focus{border-color:#800020}.gc-in::placeholder{color:#66666D}" +
    ".gc-send{flex:none;width:44px;height:auto;min-height:44px;margin:0;padding:0;border-radius:12px;border:0;background:#800020;color:#F2F0EF;cursor:pointer;display:flex;align-items:center;justify-content:center}.gc-send:disabled{opacity:.45;cursor:default}.gc-send svg{width:18px;height:18px}" +
    ".gc-foot{text-align:center;font:400 10px 'DM Mono',monospace;letter-spacing:.12em;color:#66666D;padding:0 0 8px;text-transform:uppercase}" +
    "@media(max-width:520px){.gc-panel{right:0;left:0;bottom:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0;border:0}.gc-btn{right:16px;bottom:16px}.gc-tip{display:none}}" +
    "@media(prefers-reduced-motion:reduce){.gc-btn{animation:none}.gc-m{animation:none}}" +
    "html[data-theme=light] .gc-panel{background:#F7F5F2;color:#141416;border-color:rgba(20,20,22,.12);box-shadow:0 24px 60px rgba(20,20,22,.18)}html[data-theme=light] .gc-head{background:linear-gradient(135deg,#fff,#ECE8E4);border-bottom-color:rgba(20,20,22,.1)}html[data-theme=light] .gc-av{background:#0B0B0D}html[data-theme=light] .gc-sub{color:#55545B}html[data-theme=light] .gc-x{color:#55545B}html[data-theme=light] .gc-x:hover{color:#141416;background:rgba(20,20,22,.06)}html[data-theme=light] .gc-m.bot{background:#fff;border:1px solid rgba(20,20,22,.08)}html[data-theme=light] .gc-m.me{color:#fff}html[data-theme=light] .gc-m.err{color:#55545B}html[data-theme=light] .gc-chip{color:#141416;border-color:rgba(20,20,22,.2);background:#fff}html[data-theme=light] .gc-chip:hover{border-color:#800020;background:rgba(128,0,32,.06);color:#800020}html[data-theme=light] .gc-form{background:#F7F5F2;border-top-color:rgba(20,20,22,.1)}html[data-theme=light] .gc-in{background:#fff;color:#141416;border-color:rgba(20,20,22,.14)}html[data-theme=light] .gc-in::placeholder{color:#8A8990}html[data-theme=light] .gc-foot{color:#8A8990}html[data-theme=light] .gc-tip{background:#fff;color:#141416;border-color:rgba(20,20,22,.12);box-shadow:0 8px 24px rgba(20,20,22,.15)}html[data-theme=light] .gc-dots b{background:#8A8990}";

  // ---------------------------------------------------------------------------
  // KNOWLEDGE BASE. Edit answers here. Each topic has keywords, an English (en)
  // and a Tanglish (ta) answer, and optional quick-reply chips.
  // ---------------------------------------------------------------------------
  var MENU = ["Website + Chatbot offer", "Our services", "How it works", "Talk to our team"];

  var KB = [
    {
      id: "offer",
      keys: ["price", "pricing", "cost", "rate", "rates", "charge", "charges", "fee", "fees", "budget", "quote", "quotation", "package", "offer", "14999", "14,999", "evlo", "evvalavu", "vilai", "kaasu", "panam", "how much", "website + chatbot", "website + chatbot offer", "launch offer"],
      en: "Our launch offer for local businesses: Business Website + AI Chatbot at ₹14,999.\n\n• A modern, mobile-friendly website for your business\n• A chatbot like this one that answers your customers 24/7 and collects leads\n• WhatsApp and contact buttons, Google-ready setup\n• 50% advance to start, balance on delivery\n• Optional support: ₹999/month",
      ta: "Local business-ku namma launch offer: Business Website + AI Chatbot, ₹14,999 mattum.\n\n• Mobile-la nalla theriyura modern website\n• Indha maadhiri chatbot, 24/7 customers-ku answer pannum, leads collect pannum\n• WhatsApp & contact buttons, Google-ready setup\n• Start panna 50% advance, meedhi delivery appo\n• Optional support: ₹999/month",
      chips: ["What's included?", "How long does it take?", "Talk to our team"],
    },
    {
      id: "included",
      keys: ["included", "include", "includes", "what do i get", "features", "pages", "enna enna", "ennalam", "enna kidaikum", "details"],
      en: "With the ₹14,999 package you get:\n\n• Website design + development (mobile-friendly, fast)\n• Your services, photos, location map and contact details\n• AI chatbot trained on your business FAQs\n• Lead capture: enquiries come straight to you\n• WhatsApp click-to-chat button\n• Help connecting your domain and going live\n\nExtra pages or features can be added and quoted separately.",
      ta: "₹14,999 package-la ungalukku kidaikum:\n\n• Website design + development (mobile-friendly, fast)\n• Unga services, photos, location map, contact details\n• Unga business FAQs-la train panna AI chatbot\n• Lead capture: enquiries direct-a ungalukku varum\n• WhatsApp click-to-chat button\n• Domain connect panni live panna help\n\nExtra pages/features venum na separate-a quote tharuvom.",
      chips: ["How long does it take?", "Payment terms", "Talk to our team"],
    },
    {
      id: "timeline",
      keys: ["how long", "time", "timeline", "days", "weeks", "deadline", "deliver", "delivery", "when", "eppo", "evlo naal", "ethana naal", "naal", "seekiram", "fast", "urgent", "quick"],
      en: "A Business Website + Chatbot is usually ready in about 7 to 10 working days, once we have your content (logo, photos, service details). Bigger projects get a clear timeline in the proposal.",
      ta: "Business Website + Chatbot normal-a 7 to 10 working days-la ready aagidum, unga content (logo, photos, service details) kidaicha udane. Perusa project na proposal-la clear timeline solluvom.",
      chips: ["Payment terms", "How it works", "Talk to our team"],
    },
    {
      id: "payment",
      keys: ["payment", "pay", "advance", "emi", "installment", "upi", "gpay", "balance", "kattanum", "pay pannanum"],
      en: "Simple terms: 50% advance to start, the balance when your site goes live. UPI and bank transfer are fine. Monthly support is optional at ₹999/month.",
      ta: "Simple terms: start panna 50% advance, site live aagum bodhu meedhi. UPI / bank transfer ok. Monthly support optional, ₹999/month.",
      chips: ["Monthly support", "Talk to our team"],
    },
    {
      id: "support",
      keys: ["support", "maintenance", "maintain", "update", "updates", "changes", "999", "monthly", "after delivery", "edit"],
      en: "Optional support is ₹999/month: content updates, small changes, chatbot answer updates and keeping the site running smoothly. You can also take support only when you need it.",
      ta: "Optional support ₹999/month: content updates, chinna changes, chatbot answers update, site smooth-a run aaga paathukkuvom. Venum bodhu mattum kooda edukkalam.",
      chips: ["Website + Chatbot offer", "Talk to our team"],
    },
    {
      id: "domain",
      keys: ["domain", "hosting", "host", "server", ".com", "email id", "business email", "ssl", "godaddy"],
      en: "We help you buy or connect your domain (like yourbusiness.com) and set up fast, secure hosting with SSL. Domain cost is paid directly by you, so it stays in your name.",
      ta: "Domain (yourbusiness.com maadhiri) vaanga / connect panna help pannuvom, fast & secure hosting SSL oda setup pannuvom. Domain cost neenga direct-a pay pannuveenga, so adhu unga peyar-laye irukkum.",
      chips: ["What's included?", "Talk to our team"],
    },
    {
      id: "chatbot",
      keys: ["chatbot", "chat bot", "bot", "assistant", "ai chat", "whatsapp bot", "auto reply", "automatic reply"],
      en: "You're using one right now! A chatbot on your website answers common customer questions 24/7 (prices, timings, services, location) and collects name + WhatsApp number of interested customers, so you never miss an enquiry.",
      ta: "Ippo neenga use panradhe oru chatbot dhaan! Unga website-la chatbot irundha, customers kekura common questions-ku (price, timings, services, location) 24/7 answer pannum, interested customers oda name + WhatsApp number collect pannum. Oru enquiry kooda miss aagadhu.",
      chips: ["Website + Chatbot offer", "Talk to our team"],
    },
    {
      id: "website",
      keys: ["website", "web site", "site", "webpage", "landing page", "online", "web design", "ecommerce", "e-commerce", "online store", "shop"],
      en: "We build fast, modern, mobile-friendly websites for businesses: business sites, landing pages and online stores. For local businesses, our Website + AI Chatbot package at ₹14,999 is the easiest way to start.",
      ta: "Business-ku fast, modern, mobile-friendly websites panni tharuvom: business sites, landing pages, online stores. Local business-ku namma Website + AI Chatbot package ₹14,999 dhaan easy start.",
      chips: ["Website + Chatbot offer", "What's included?", "Talk to our team"],
    },
    {
      id: "tech",
      keys: ["ai", "artificial intelligence", "automation", "automate", "agent", "agents", "workflow", "app", "apps", "mobile app", "android", "ios", "software", "crm", "erp", "analytics", "computer vision", "integration", "consulting", "tech"],
      en: "Intelligent Technology:\n• AI chatbots & virtual assistants\n• AI agents & workflow automation\n• Generative AI content & tools\n• Predictive analytics, computer vision\n• Websites, web & mobile apps\n• Custom software & AI consulting\n\nTell us your requirement and we'll send a clear scope and quote.",
      ta: "Intelligent Technology:\n• AI chatbots & virtual assistants\n• AI agents & workflow automation\n• Generative AI content & tools\n• Predictive analytics, computer vision\n• Websites, web & mobile apps\n• Custom software & AI consulting\n\nUnga requirement sollunga, clear scope & quote anuppuvom.",
      chips: ["Talk to our team", "Our services"],
    },
    {
      id: "ads",
      keys: ["marketing", "advertising", "ads", "ad", "advertisement", "promotion", "promote", "social media", "instagram", "facebook", "meta ads", "google ads", "seo", "leads", "lead generation", "branding", "brand", "logo", "design", "poster", "posters", "graphic"],
      en: "Advertising:\n• Brand strategy & identity (logo, brand look)\n• Creative campaigns\n• Performance & digital marketing (Google, Meta ads)\n• Lead generation\n• Social media management\n• Graphic design & B2B collateral",
      ta: "Advertising:\n• Brand strategy & identity (logo, brand look)\n• Creative campaigns\n• Performance & digital marketing (Google, Meta ads)\n• Lead generation\n• Social media management\n• Graphic design & B2B collateral",
      chips: ["Talk to our team", "Our services"],
    },
    {
      id: "media",
      keys: ["video", "videos", "film", "films", "shoot", "shooting", "photo", "photos", "photography", "reels", "reel", "shorts", "youtube", "content", "event", "events", "ad film", "corporate video"],
      en: "Media:\n• Corporate & brand films\n• Product & promotional videos\n• Photography\n• Social & short-form content (reels, shorts)\n• Event coverage\n• Media partnerships",
      ta: "Media:\n• Corporate & brand films\n• Product & promotional videos\n• Photography\n• Social & short-form content (reels, shorts)\n• Event coverage\n• Media partnerships",
      chips: ["Talk to our team", "Our services"],
    },
    {
      id: "services",
      keys: ["services", "service", "what do you do", "what you do", "offerings", "enna panreenga", "enna pannuvinga", "enna service", "enna panuveenga", "help me", "work"],
      en: "GENOVA AI Studio has three service lines, one point of contact:\n\n1. Intelligent Technology: AI chatbots, automation, websites, apps, software\n2. Advertising: branding, digital marketing, social media, lead generation\n3. Media: brand films, product videos, photography, reels\n\nWhich one are you interested in?",
      ta: "GENOVA AI Studio-la moonu service lines, oru point of contact:\n\n1. Intelligent Technology: AI chatbots, automation, websites, apps, software\n2. Advertising: branding, digital marketing, social media, lead generation\n3. Media: brand films, product videos, photography, reels\n\nUngalukku edhu venum?",
      chips: ["AI & Tech", "Advertising", "Media", "Website + Chatbot offer"],
    },
    {
      id: "process",
      keys: ["how it works", "how does it work", "process", "steps", "procedure", "how to start", "start", "epdi", "eppadi", "get started"],
      en: "How we work:\n1. Brief: you share your requirement\n2. Proposal: clear scope, timeline and quote\n3. Team: we assign the right specialists\n4. Delivery: milestones, updates, quality checks\n5. Support: ongoing help when you need it",
      ta: "Epdi work pannuvom:\n1. Brief: unga requirement sollunga\n2. Proposal: clear scope, timeline, quote\n3. Team: correct specialists assign pannuvom\n4. Delivery: milestones, updates, quality checks\n5. Support: venum bodhu ongoing help",
      chips: ["Website + Chatbot offer", "Talk to our team"],
    },
    {
      id: "about",
      keys: ["who are you", "about", "genova", "company", "who is", "why genova", "why you", "trust", "experience", "neenga yaaru", "yaaru"],
      en: "GENOVA AI Studio is a Bengaluru-based B2B services company for AI & Tech, Advertising and Media. You get one accountable partner and one point of contact, backed by a vetted network of specialists. We own the plan, timeline and quality.\n\nEvery Generation. One Playground.",
      ta: "GENOVA AI Studio, Bengaluru-la irukkura B2B services company: AI & Tech, Advertising, Media. Ungalukku oru accountable partner, oru point of contact, pinnadi vetted specialists network. Plan, timeline, quality ellam naanga paathukkuvom.\n\nEvery Generation. One Playground.",
      chips: ["Our services", "Talk to our team"],
    },
    {
      id: "location",
      keys: ["where", "location", "located", "address", "office", "bengaluru", "bangalore", "chennai", "city", "enga", "engirukeenga"],
      en: "We're based in Bengaluru and work with businesses across India, fully online: calls, WhatsApp and video meetings.",
      ta: "Naanga Bengaluru-la irukkom. India full-a businesses kooda online-la work pannuvom: call, WhatsApp, video meeting.",
      chips: ["Talk to our team"],
    },
    {
      id: "demo",
      keys: ["demo", "sample", "example", "portfolio", "previous work", "projects", "show me"],
      en: "This chat is itself a live demo of the chatbot we add to client websites! Share your details and our team will send you more examples on WhatsApp.",
      ta: "Ippo neenga pesuradhe oru live demo dhaan! Unga details kudunga, namma team WhatsApp-la innum examples anuppuvanga.",
      chips: ["Talk to our team", "Website + Chatbot offer"],
    },
    {
      id: "contact",
      keys: ["contact", "email", "mail", "phone", "call", "number", "whatsapp", "reach", "talk", "speak"],
      en: "You can email us at hello@genovaaistudio.com, or I can take your details right here and our team will call or WhatsApp you.",
      ta: "hello@genovaaistudio.com-ku email pannalam, illa inga unga details kudunga, namma team call / WhatsApp pannuvanga.",
      chips: ["Talk to our team"],
    },
    {
      id: "greet",
      keys: ["hi", "hii", "hello", "hey", "vanakkam", "good morning", "good evening", "good afternoon", "hai", "helo"],
      en: "Hi! How can I help you today?",
      ta: "Vanakkam! Ungalukku enna help venum?",
      chips: MENU,
    },
    {
      id: "thanks",
      keys: ["thanks", "thank you", "thank", "nandri", "ok", "okay", "super", "great", "cool", "bye"],
      en: "You're welcome! If you need anything else, I'm right here.",
      ta: "Nandri! Vera edhavadhu venum na inga dhaan irukken.",
      chips: MENU,
    },
  ];

  // Chip labels that map straight to a topic or action.
  var CHIP_MAP = {
    "website + chatbot offer": "offer",
    "our services": "services",
    "how it works": "process",
    "what's included?": "included",
    "how long does it take?": "timeline",
    "payment terms": "payment",
    "monthly support": "support",
    "ai & tech": "tech",
    advertising: "ads",
    media: "media",
  };

  var LEAD_KEYS = ["talk to our team", "call back", "callback", "call me", "contact me", "interested", "book a call", "proposal", "get a quote", "call pannunga", "pesanum", "start pannalam", "sign up"];

  var TA_WORDS = ["enna", "epdi", "eppadi", "venum", "vendum", "sollu", "sollunga", "pannu", "panna", "pannunga", "evlo", "irukka", "iruku", "irukku", "naan", "nan", "unga", "ungal", "enaku", "enakku", "da", "nga", "illa", "aama", "seri", "vanakkam", "nandri", "eppo", "enga", "yaaru", "kudunga", "theriyuma", "pathi", "kaasu", "romba", "konjam", "ah", "la", "ku", "dhaan", "thaan", "mudiyuma", "aagum"];

  function norm(s) {
    return (" " + String(s).toLowerCase().replace(/[^a-z0-9₹+.,'&஀-௿\s]/g, " ").replace(/\s+/g, " ") + " ");
  }
  function has(t, k) {
    return k.indexOf(" ") >= 0 || /[^a-z0-9]/.test(k) ? t.indexOf(k) >= 0 : t.indexOf(" " + k + " ") >= 0;
  }
  function isTamil(text) {
    if (/[஀-௿]/.test(text)) return true;
    var t = norm(text), n = 0;
    TA_WORDS.forEach(function (w) {
      if (has(t, w)) n++;
    });
    if (n >= 2) return true;
    return n === 1 && !/ (the|is|are|what|how|do|you|can|i|my) /.test(t);
  }
  function findTopic(text) {
    var t = norm(text), best = null, score = 0;
    KB.forEach(function (topic) {
      var s = 0;
      topic.keys.forEach(function (k) {
        if (has(t, k)) s += k.length > 4 ? 2 : 1;
      });
      if (s > score) {
        score = s;
        best = topic;
      }
    });
    return best;
  }
  function wantsLead(text) {
    var t = norm(text);
    return LEAD_KEYS.some(function (k) {
      return has(t, k);
    });
  }
  function findPhone(text) {
    var m = String(text).replace(/[\s-]/g, "").match(/(\+?91)?[6-9]\d{9}/);
    return m ? m[0] : "";
  }
  function findEmail(text) {
    var m = String(text).match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i);
    return m ? m[0] : "";
  }

  // ---------------------------------------------------------------------------
  // CONVERSATION
  // ---------------------------------------------------------------------------
  var state = { lang: "en", lead: null, step: "" };
  try {
    var saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
    if (saved && saved.msgs) state = saved.state || state;
    var history = (saved && saved.msgs) || [];
  } catch (e) {
    history = [];
  }
  function save() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ state: state, msgs: history.slice(-40) }));
    } catch (e) {}
  }

  function L(en, ta) {
    return state.lang === "ta" ? ta : en;
  }

  function startLead(need) {
    state.lead = { name: "", phone: "", email: "", need: need || "" };
    state.step = "name";
    return {
      text: L("Great! Our team will contact you. What's your name?", "Super! Namma team ungala contact pannuvanga. Unga peyar enna?"),
      chips: [],
    };
  }

  function leadStep(text) {
    var lead = state.lead, t = norm(text);
    if (has(t, "cancel") || has(t, "stop") || has(t, "venam") || has(t, "later")) {
      state.step = "";
      state.lead = null;
      return { text: L("No problem. Ask me anything else!", "Paravaillai. Vera enna venum kelunga!"), chips: MENU };
    }
    if (state.step === "name") {
      lead.name = String(text).replace(/^(my name is|i am|i'm|this is|naan|en peyar|en per|name)\s*/i, "").trim().slice(0, 60);
      var p = findPhone(text);
      if (p) lead.phone = p;
      state.step = lead.phone ? "need" : "phone";
      if (state.step === "phone")
        return { text: L("Thanks " + lead.name + "! Your WhatsApp / phone number?", "Nandri " + lead.name + "! Unga WhatsApp / phone number?"), chips: [] };
    } else if (state.step === "phone") {
      var phone = findPhone(text), email = findEmail(text);
      if (!phone && !email)
        return { text: L("Please share a valid 10-digit mobile number (or an email).", "Correct-aana 10-digit mobile number kudunga (illa email)."), chips: [] };
      lead.phone = phone;
      lead.email = email;
      state.step = "need";
    } else if (state.step === "need") {
      lead.need = (lead.need ? lead.need + " | " : "") + String(text).slice(0, 500);
      state.step = "";
      return finishLead();
    }
    if (state.step === "need") {
      if (lead.need && lead.need !== "Talk to our team") {
        state.step = "";
        return finishLead();
      }
      lead.need = "";
      return {
        text: L("What do you need? (for example: website + chatbot for my shop, Instagram marketing, product video)", "Ungalukku enna venum? (example: kadai-ku website + chatbot, Instagram marketing, product video)"),
        chips: ["Website + Chatbot", "AI / App / Software", "Marketing / Ads", "Video / Photos"],
      };
    }
    return { text: "", chips: [] };
  }

  function finishLead() {
    var lead = state.lead;
    lead.at = new Date().toISOString();
    sendLead(lead);
    state.lead = null;
    return {
      text: L(
        "Thank you " + lead.name + "! ✅ Our team will contact you on " + (lead.phone || lead.email) + " soon. Anything else I can help with?",
        "Nandri " + lead.name + "! ✅ Namma team " + (lead.phone || lead.email) + "-la seekiram contact pannuvanga. Vera edhavadhu venuma?"
      ),
      chips: ["Website + Chatbot offer", "Our services"],
    };
  }

  function reply(text) {
    if (isTamil(text)) state.lang = "ta";
    else if (/\b(the|what|how|is|are|do|you|please|can)\b/i.test(text)) state.lang = "en";

    if (state.step) return leadStep(text);

    var key = CHIP_MAP[String(text).toLowerCase().trim()];
    var topic = key
      ? KB.filter(function (k) {
          return k.id === key;
        })[0]
      : null;

    // Visitor typed their number straight away.
    if (!topic && (findPhone(text) || findEmail(text))) {
      state.lead = { name: "", phone: findPhone(text), email: findEmail(text), need: "" };
      state.step = "name";
      return { text: L("Thanks! May I know your name?", "Nandri! Unga peyar enna?"), chips: [] };
    }

    if (!topic && wantsLead(text)) {
      var maybe = findTopic(text);
      var need = maybe && maybe.id !== "contact" && maybe.id !== "greet" ? text : "";
      return startLead(need);
    }
    if (String(text).toLowerCase().trim() === "talk to our team") return startLead("Talk to our team");

    topic = topic || findTopic(text);
    if (topic) return { text: topic[state.lang] || topic.en, chips: topic.chips || MENU };

    return {
      text: L(
        "Sorry, I didn't fully get that. I can help with our Website + Chatbot offer, services, pricing and timelines. Or share your details and our team will call you.",
        "Sorry, sariya puriyala. Website + Chatbot offer, services, price, timeline pathi kelunga. Illa unga details kudunga, namma team call pannuvanga."
      ),
      chips: MENU,
    };
  }

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var ICON_CHAT =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.6"/></svg>';
  var ICON_X =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_SEND =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var btn = document.createElement("button");
  btn.className = "gc-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Chat with GENOVA");
  btn.innerHTML = ICON_CHAT;

  var tip = document.createElement("div");
  tip.className = "gc-tip";
  tip.textContent = "Hi! Need a website or AI chatbot? Ask me.";

  var panel = document.createElement("section");
  panel.className = "gc-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "GENOVA chat");
  panel.innerHTML =
    '<div class="gc-head"><div class="gc-av"><img src="/favicon.svg" alt=""></div><div><div class="gc-title">GENOVA Assistant</div><div class="gc-sub"><i></i>Online · replies instantly</div></div><button class="gc-x" type="button" aria-label="Close chat">' +
    ICON_X +
    '</button></div><div class="gc-log" aria-live="polite"></div><div class="gc-chips"></div><form class="gc-form"><textarea class="gc-in" rows="1" placeholder="Type in English or Tanglish..." aria-label="Message" maxlength="600"></textarea><button class="gc-send" type="submit" aria-label="Send">' +
    ICON_SEND +
    '</button></form><div class="gc-foot">GENOVA AI Studio · chatbot demo</div>';

  document.body.appendChild(tip);
  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var log = panel.querySelector(".gc-log");
  var chipsBox = panel.querySelector(".gc-chips");
  var form = panel.querySelector(".gc-form");
  var input = panel.querySelector(".gc-in");
  var send = panel.querySelector(".gc-send");

  function bubble(cls, text) {
    var d = document.createElement("div");
    d.className = "gc-m " + cls;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function showChips(list) {
    chipsBox.innerHTML = "";
    (list || []).forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gc-chip";
      b.textContent = c;
      b.onclick = function () {
        ask(c);
      };
      chipsBox.appendChild(b);
    });
  }

  function render() {
    log.innerHTML = "";
    bubble("bot", GREETING);
    history.forEach(function (m) {
      bubble(m.role === "user" ? "me" : "bot", m.text);
    });
    var last = history[history.length - 1];
    showChips(last && last.chips ? last.chips : history.length ? MENU : MENU);
  }

  function sendLead(lead) {
    // Emails the lead to the GENOVA inbox through FormSubmit
    // (the very first lead sends a one-time activation email to that inbox).
    try {
      fetch("https://formsubmit.co/ajax/" + LEAD_EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New website chat lead: " + (lead.name || "Visitor"),
          _template: "table",
          _captcha: "false",
          Name: lead.name,
          Phone_WhatsApp: lead.phone,
          Email: lead.email,
          Need: lead.need,
          Page: location.href,
          Time: lead.at,
        }),
      }).catch(function () {});
    } catch (e) {}
  }

  var busy = false;
  function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    send.disabled = true;
    chipsBox.innerHTML = "";
    history.push({ role: "user", text: text });
    bubble("me", text);
    input.value = "";
    input.style.height = "";
    var r = reply(text);
    var typing = bubble("bot", "");
    typing.innerHTML = '<span class="gc-dots"><b></b><b></b><b></b></span>';
    setTimeout(function () {
      typing.remove();
      history.push({ role: "bot", text: r.text, chips: r.chips });
      save();
      bubble("bot", r.text);
      showChips(r.chips);
      busy = false;
      send.disabled = false;
      if (window.matchMedia("(min-width: 521px)").matches) input.focus();
    }, 450 + Math.min(r.text.length * 4, 900));
  }

  function open() {
    panel.classList.add("open");
    tip.classList.remove("on");
    btn.innerHTML = ICON_X;
    btn.setAttribute("aria-label", "Close chat");
  }
  function close() {
    panel.classList.remove("open");
    btn.innerHTML = ICON_CHAT;
    btn.setAttribute("aria-label", "Chat with GENOVA");
  }

  btn.onclick = function () {
    panel.classList.contains("open") ? close() : open();
  };
  tip.onclick = open;
  panel.querySelector(".gc-x").onclick = close;
  form.onsubmit = function (e) {
    e.preventDefault();
    ask(input.value);
  };
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask(input.value);
    }
  });
  input.addEventListener("input", function () {
    input.style.height = "";
    input.style.height = Math.min(input.scrollHeight, 100) + "px";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) close();
  });
  // Any link/button with data-open-chat opens the chat.
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-open-chat]");
    if (t) {
      e.preventDefault();
      open();
    }
  });

  render();
  setTimeout(function () {
    if (!panel.classList.contains("open")) tip.classList.add("on");
    setTimeout(function () {
      tip.classList.remove("on");
    }, 7000);
  }, 6000);
})();
