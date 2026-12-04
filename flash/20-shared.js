/* Brand template: one block per company or event. Everything else is generic.
   Add ?theme=wedding to the link to see the same game as a wedding version. */
window.THEMES = {
  flash: {
    name: "Flash Experience", tagline: "Photo booth", event: "Your event · Date", icon: "⚡",
    site: "company.html", siteLabel: "flash-experience.example",
    c1: "#3b3fd8", c2: "#7b3fe4", accent: "#ffd23f", ink: "#14141f",
    foods: ["⚡", "📸", "✨", "🎉"], mine: "🪨", bg1: "#14162b", bg2: "#3b3fd8",
    gameSeconds: 45, factsTitle: "Did you know?",
    facts: ["Flash Experience is a placeholder brand for this demo.", "Every photo is shaped on the guest screen first, then printed on site (demo).", "Tip: a branded frame makes every guest photo a small ad for the event."],
    prize: "a Flash Experience goodie bag", perk: "Show this screen at the booth for a free extra print.",
    organiser: "Flash Experience (made-up demo brand)", frame: "logo", f1: "Flash Experience", f2: "Your event · Date"
  },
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
    organiser: "Bergquell AG (made-up demo company)",
    frame: "logo", f1: "Bergquell", f2: "Team Day 2026 · Swiss mineral water"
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
    organiser: "Anna & Luca (made-up demo couple)",
    frame: "wedding", f1: "Anna & Luca", f2: "14 June 2027"
  },
  fair: {"name": "Bergquell", "tagline": "Swiss mineral water", "event": "Swiss Food Fair · Hall 2, Stand 14", "icon": "🏪", "c1": "#0b5d8a", "c2": "#12a3b4", "accent": "#ffd23f", "ink": "#08283b", "foods": ["💧", "🍋", "🧊", "🏔️"], "mine": "🪨", "bg1": "#0d3b5c", "bg2": "#145f86", "factsTitle": "Visit our stand", "facts": ["Stand 14 in Hall 2 has free tasting all day (demo fact).", "Bergquell has been bottled at the same Alpine spring since 1962.", "New this year: a glass bottle that is refilled up to 40 times (demo fact).", "Ask at the stand about trade prices for restaurants and offices (demo fact).", "Our spring water filters through Alpine rock for about 12 years.", "Tip: scan the code at the stand to book a delivery sample (demo fact)."], "prize": "a Bergquell tasting box worth CHF 80", "perk": "Show this screen at Stand 14 for a free tasting.", "organiser": "Bergquell AG (made-up demo company)", "frame": "logo", "f1": "Bergquell", "f2": "Swiss Food Fair · Hall 2, Stand 14", "site": "company.html?theme=fair", "siteLabel": "fair.example", "gameSeconds": 45},
  birthday: {"name": "Marta turns 40", "tagline": "Birthday party", "event": "12 May 2027", "icon": "🎂", "c1": "#6b3fa0", "c2": "#e0709b", "accent": "#ffd23f", "ink": "#2a1245", "foods": ["🎂", "🎈", "🍰", "🎁"], "mine": "🌶️", "bg1": "#2f1456", "bg2": "#6b3fa0", "factsTitle": "About Marta", "facts": ["Marta was born during a snowstorm and arrived 3 days early (made-up demo fact).", "She has never missed a birthday cake, 40 out of 40.", "Her secret talent: she can name any song in 3 notes.", "Marta's first job was delivering newspapers by bike.", "She has visited 23 countries and wants to reach 30.", "Tip: the dance floor opens at 20:00 and Marta leads the first song."], "prize": "a dinner for two, gift of Marta", "perk": "Show this screen at the bar for a birthday shot.", "organiser": "Marta's friends (made-up demo party)", "frame": "birthday", "f1": "Happy birthday, Marta!", "f2": "Turning 40 · 12 May", "site": "company.html?theme=birthday", "siteLabel": "birthday.example", "gameSeconds": 45},
  party: {"name": "Summer Party", "tagline": "Rooftop night", "event": "Saturday 20 June", "icon": "🎉", "c1": "#c2410c", "c2": "#f59e0b", "accent": "#fff1a8", "ink": "#3b1405", "foods": ["🍹", "🎶", "🍕", "🪩"], "mine": "🌶️", "bg1": "#431407", "bg2": "#c2410c", "factsTitle": "Party facts", "facts": ["The rooftop is open until 02:00 (demo fact).", "The playlist has 312 songs. Requests go to the DJ.", "Pizza comes out of the oven at 22:00 (demo fact).", "The photo wall wins best spot after 23:00.", "There is a free cloakroom next to the lift (demo fact).", "Tip: last drinks are at 01:30."], "prize": "two tickets to the next party", "perk": "Show this screen at the bar for a free first drink.", "organiser": "Rooftop Collective (made-up demo party)", "frame": "logo", "f1": "Summer Party", "f2": "Rooftop night · 20 June", "site": "company.html?theme=party", "siteLabel": "party.example", "gameSeconds": 45},
  graduation: {"name": "Class of 2027", "tagline": "Graduation day", "event": "Uni Bern · 27 June 2027", "icon": "🎓", "c1": "#1e3a8a", "c2": "#3b82f6", "accent": "#fde68a", "ink": "#0f1f4d", "foods": ["🎓", "📜", "⭐", "🥂"], "mine": "📚", "bg1": "#0f1f4d", "bg2": "#1e3a8a", "factsTitle": "Class facts", "facts": ["The class of 2027 has 212 graduates (made-up demo fact).", "The longest thesis had 311 pages.", "Most popular study spot: the library window seat.", "The class drank an estimated 40,000 coffees (demo fact).", "Three couples met in this class.", "Tip: group photo is at 16:00 on the main steps."], "prize": "a book voucher worth CHF 100", "perk": "Show this screen at the garden for a free drink.", "organiser": "Class of 2027 committee (made-up demo)", "frame": "logo", "f1": "Class of 2027", "f2": "Uni Bern · 27 June 2027", "site": "company.html?theme=graduation", "siteLabel": "graduation.example", "gameSeconds": 45},
  other: {"name": "My Event", "tagline": "Add your own title", "event": "Date and place", "icon": "⭐", "c1": "#374151", "c2": "#6b7280", "accent": "#fcd34d", "ink": "#111827", "foods": ["⭐", "🎈", "🍀", "🎁"], "mine": "🪨", "bg1": "#111827", "bg2": "#374151", "factsTitle": "Fun facts", "facts": ["This is a demo fact: you can write your own about the event.", "Replace these with facts guests will enjoy.", "Keep each fact to one or two sentences.", "Facts pop up when a guest eats a star in the game.", "Six facts fit the game, more can be added.", "Tip: add the schedule or a secret hint as the last fact."], "prize": "a surprise prize", "perk": "Show this screen at the host for a small gift.", "organiser": "Your event (made-up demo)", "frame": "logo", "f1": "My Event", "f2": "Date and place", "site": "company.html?theme=other", "siteLabel": "other.example", "gameSeconds": 45}
};
try{const cu=JSON.parse(localStorage.getItem('pbdemo.custom')||'null');if(cu){THEMES.custom=Object.assign({},THEMES[cu.base]||THEMES.company,cu.o||{})}}catch(e){}
(function () {
  const q = new URLSearchParams(location.search).get("theme");
  const key = (q && THEMES[q]) ? q : (sessionStorage.getItem("pbtheme") || "flash");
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

if (BRAND.logo) document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".logo i").forEach(i => { i.textContent = ""; i.style.background = "#fff"; i.style.overflow = "hidden"; i.innerHTML = '<img alt="" style="width:100%;height:100%;object-fit:contain" src="' + BRAND.logo + '">'; });
});
