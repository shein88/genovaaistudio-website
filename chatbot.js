/* GENOVA AI Studio chat widget. Talks to /api/chat. */
(function () {
  "use strict";
  var LEAD_EMAIL = "hello@genovaaistudio.com";
  var STORE = "genova-chat-v1";
  var GREETING =
    "Hi! I'm the GENOVA assistant. Ask me about AI chatbots, websites, marketing or video, or tell me what your business needs.";
  var CHIPS = ["Website + AI chatbot price?", "What services do you offer?", "I need a call back"];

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
    "@media(prefers-reduced-motion:reduce){.gc-btn{animation:none}.gc-m{animation:none}}";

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
    '<div class="gc-head"><div class="gc-av"><img src="/favicon.svg" alt=""></div><div><div class="gc-title">GENOVA Assistant</div><div class="gc-sub"><i></i>AI · replies instantly</div></div><button class="gc-x" type="button" aria-label="Close chat">' +
    ICON_X +
    '</button></div><div class="gc-log" aria-live="polite"></div><div class="gc-chips"></div><form class="gc-form"><textarea class="gc-in" rows="1" placeholder="Type your message..." aria-label="Message" maxlength="1500"></textarea><button class="gc-send" type="submit" aria-label="Send">' +
    ICON_SEND +
    '</button></form><div class="gc-foot">GENOVA AI Studio · AI chatbot demo</div>';

  document.body.appendChild(tip);
  document.body.appendChild(panel);
  document.body.appendChild(btn);

  var log = panel.querySelector(".gc-log");
  var chips = panel.querySelector(".gc-chips");
  var form = panel.querySelector(".gc-form");
  var input = panel.querySelector(".gc-in");
  var send = panel.querySelector(".gc-send");

  var history = [];
  try {
    history = JSON.parse(sessionStorage.getItem(STORE) || "[]") || [];
  } catch (e) {
    history = [];
  }
  function save() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(history.slice(-30)));
    } catch (e) {}
  }

  function bubble(cls, text) {
    var d = document.createElement("div");
    d.className = "gc-m " + cls;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function render() {
    log.innerHTML = "";
    bubble("bot", GREETING);
    history.forEach(function (m) {
      bubble(m.role === "user" ? "me" : "bot", m.content);
    });
    chips.innerHTML = "";
    if (!history.length) {
      CHIPS.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "gc-chip";
        b.textContent = c;
        b.onclick = function () {
          ask(c);
        };
        chips.appendChild(b);
      });
    }
  }

  function sendLead(lead) {
    // Emails the lead to the GENOVA inbox through FormSubmit (first lead triggers a one-time activation email).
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
          Business: lead.business,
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
    chips.innerHTML = "";
    history.push({ role: "user", content: text });
    save();
    bubble("me", text);
    input.value = "";
    input.style.height = "";
    var typing = bubble("bot", "");
    typing.innerHTML = '<span class="gc-dots"><b></b><b></b><b></b></span>';

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history }),
    })
      .then(function (r) {
        return r.json().catch(function () {
          return {};
        });
      })
      .then(function (data) {
        typing.remove();
        if (data && data.reply) {
          history.push({ role: "assistant", content: data.reply });
          save();
          bubble("bot", data.reply);
          if (data.lead) sendLead(data.lead);
        } else {
          history.pop();
          save();
          bubble("err", (data && data.error) || "Sorry, I couldn't reply. Please email " + LEAD_EMAIL + ".");
        }
      })
      .catch(function () {
        typing.remove();
        history.pop();
        save();
        bubble("err", "Network issue. Please try again.");
      })
      .then(function () {
        busy = false;
        send.disabled = false;
        input.focus();
      });
  }

  function open() {
    panel.classList.add("open");
    tip.classList.remove("on");
    btn.innerHTML = ICON_X;
    btn.setAttribute("aria-label", "Close chat");
    setTimeout(function () {
      input.focus();
    }, 200);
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

  // Open from any link/button with data-open-chat.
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
