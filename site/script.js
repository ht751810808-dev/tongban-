const header = document.querySelector("[data-elevate]");
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const revealTargets = document.querySelectorAll(
  ".manifest, .pain-panel, .product-copy, .device-stage, .academy-layout article, .system-core, .orbit-map, .business-table div, .impact-copy, .impact-grid div, .trial-section > div, .trial-form"
);

const elevateHeader = () => {
  header?.classList.toggle("is-elevated", window.scrollY > 24);
};

elevateHeader();
window.addEventListener("scroll", elevateHeader, { passive: true });

revealTargets.forEach((target) => target.setAttribute("data-reveal", ""));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealTargets.forEach((target) => revealObserver.observe(target));

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -48% 0px" }
);

sections.forEach((section) => activeObserver.observe(section));

const trialButton = document.querySelector(".trial-form button");
trialButton?.addEventListener("click", () => {
  trialButton.textContent = "已记录试点意向";
  trialButton.setAttribute("aria-live", "polite");
});
