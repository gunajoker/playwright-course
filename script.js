// WhatsApp number: country code + number, digits only (India +91 assumed)
const WHATSAPP_NUMBER = "919159132746";

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Audience tabs
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");
tabs.forEach(tab =>
  tab.addEventListener("click", () => {
    tabs.forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
    panels.forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
  })
);

// Enquiry form -> opens WhatsApp with the details pre-filled.
// (No backend needed. Swap this for Formspree/Google Forms later if you want email capture.)
const form = document.getElementById("enquiry-form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  msg.textContent = "";
  form.querySelectorAll(".invalid").forEach(el => el.classList.remove("invalid"));

  const data = new FormData(form);
  const name = (data.get("name") || "").trim();
  const phone = (data.get("phone") || "").trim();
  const track = data.get("track");
  const batch = data.get("batch");

  const missing = [];
  if (!name) missing.push("name");
  if (!/^[+\d][\d\s-]{6,}$/.test(phone)) missing.push("phone");
  if (!track) missing.push("track");
  if (!batch) missing.push("batch");
  if (missing.length) {
    missing.forEach(n => form.elements[n].classList.add("invalid"));
    msg.textContent = "Please fill in your name, a valid phone number, your track and preferred batch.";
    return;
  }

  const text =
    "Hi, I'd like to book the free Playwright demo class.\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Email: " + ((data.get("email") || "").trim() || "-") + "\n" +
    "Track: " + track + "\n" +
    "Batch: " + batch + "\n" +
    "Note: " + ((data.get("message") || "").trim() || "-");

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
});

// Floating WhatsApp button and footer year
document.getElementById("wa-float").href =
  "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hi, I'm interested in the Playwright course.");
document.getElementById("year").textContent = new Date().getFullYear();
