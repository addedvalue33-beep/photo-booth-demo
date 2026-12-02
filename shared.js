/* Brand template: one block per company or event. Everything else is generic.
   Add ?theme=wedding to the link to see the same game as a wedding version. */
window.THEMES = {
  company: {
    name: "Bergquell", tagline: "Swiss mineral water", event: "Team Day 2026", icon: "💧",
    site: "company.html", siteLabel: "bergquell.example",
    c1: "#0b5d8a", c2: "#12a3b4", accent: "#ffd23f", ink: "#08283b",
    foods: ["💧", "🍋", "🧊", "🏔️"], mine: "🪨", bg1: "#0d3b5c", bg2: "#145f86",
    gameSeconds: 45,
    factsTitle: "Did you know?",
    facts: [
      "Bergquell has been bottled at the same spring in the Swiss Alps since 1962.",
      "Every bottle is made from 100% recycled plastic (demo fact).",
      "The water spends about 12 years filtering through Alpine rock before it reaches the spring.",
      "Bergquell delivers to over 3,000 offices and restaurants across Switzerland (demo fact).",
      "Our new glass bottle returns to the spring and is refilled up to 40 times (demo fact).",
      "Tip: Bergquell Sparkling has no added sugar and only 3 ingredients: water, CO2, rock (demo fact)."
    ],
    prize: "a Bergquell hamper worth CHF 150",
    perk: "Show this screen at the Bergquell stand for a free bottle.",
    organiser: "Bergquell AG (made-up demo company)"
  },
  wedding: {
    name: "Anna & Luca", tagline: "Our wedding", event: "14 June 2027", icon: "💍",
    site: "company.html?theme=wedding", siteLabel: "anna-and-luca.example",
    c1: "#8a3b5c", c2: "#d9798f", accent: "#ffe08a", ink: "#3a1226",
    foods: ["💍", "🥂", "🎂", "💐"], mine: "🌶️", bg1: "#4b1d3a", bg2: "#8a3b5c",
    gameSeconds: 45,
    factsTitle: "About the couple",
    facts: [
      "Anna and Luca met in 2016 on a delayed train from Zurich to Bern (made-up demo fact).",
      "Luca proposed on a mountain hut terrace after Anna won the hike race.",
      "Their first date was a cheese fondue. Luca burned the bread twice.",
      "The wedding cake is baked by Anna's grandmother, as it was for her parents.",
      "They have been together 4,018 days today (demo fact).",
      "Tip: the dance floor opens at 21:00. Anna says everyone must dance."
    ],
    prize: "a dinner for two, gift of the couple",
    perk: "Show this screen at the bar for a welcome drink.",
    organiser: "Anna & Luca (made-up demo couple)"
  }
};
(function () {
  const q = new URLSearchParams(location.search).get("theme");
  const key = (q && THEMES[q]) ? q : (sessionStorage.getItem("pbtheme") || "company");
  try { sessionStorage.setItem("pbtheme", key); } catch (e) {}
  window.BRAND = THEMES[key]; window.THEME_KEY = key;
  const r = document.documentElement.style, b = BRAND;
  r.setProperty("--c1", b.c1); r.setProperty("--c2", b.c2); r.setProperty("--accent", b.accent); r.setProperty("--ink", b.ink);
})();
/* Counts are stored on this device only (demo). A real version sends them to a Swiss-hosted backend. */
window.STORE = {
  key: "pbdemo.events.v2",
  all() { try { return JSON.parse(localStorage.getItem(this.key) || "[]"); } catch (e) { return []; } },
  add(type, extra) {
    const a = this.all(); a.push(Object.assign({ t: Date.now(), type }, extra || {}));
    try { localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {}
  },
  clear() { try { localStorage.removeItem(this.key); } catch (e) {} }
};
