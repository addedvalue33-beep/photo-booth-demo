/* Brand template: change this block per company. Everything else is generic. */
window.BRAND = {
  name: "Bergquell",
  tagline: "Swiss mineral water",
  event: "Team Day 2026",
  site: "company.html",          // the company website guests are sent to
  siteLabel: "bergquell.example",
  c1: "#0b5d8a", c2: "#12a3b4", accent: "#ffd23f", ink: "#08283b",
  good: "💧", bad: "🪨", goodName: "drops", gameSeconds: 20,
  perk: "Show this screen at the Bergquell stand for a free bottle."
};
/* Counts are stored on this device only (demo). A real version would send them to a Swiss-hosted backend. */
window.STORE = {
  key: "pbdemo.events.v1",
  all() { try { return JSON.parse(localStorage.getItem(this.key) || "[]"); } catch (e) { return []; } },
  add(type, extra) {
    const a = this.all(); a.push(Object.assign({ t: Date.now(), type }, extra || {}));
    try { localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {}
  },
  clear() { try { localStorage.removeItem(this.key); } catch (e) {} }
};
(function () {
  const b = window.BRAND, r = document.documentElement.style;
  r.setProperty("--c1", b.c1); r.setProperty("--c2", b.c2); r.setProperty("--accent", b.accent); r.setProperty("--ink", b.ink);
})();
