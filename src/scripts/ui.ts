// Client UI for the homepage: header state, mobile menu, «траса», bottom call bar, helper «Що з кондиціонером?».
// No data is sent anywhere.

const hero = document.querySelector<HTMLElement>("[data-hero]");
const header = document.querySelector<HTMLElement>("[data-header]");
const callbar = document.querySelector<HTMLElement>("[data-callbar]");
const traceNav = document.querySelector<HTMLElement>("[data-trace]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Header: ink over the hero, concrete after it. Call bar and «траса» appear after the hero. */
function setPastHero(past: boolean): void {
  header?.classList.toggle("is-solid", past);
  callbar?.classList.toggle("is-hidden", !past);
  traceNav?.classList.toggle("is-hidden", !past);
}
if (hero && "IntersectionObserver" in window) {
  setPastHero(false);
  const headerH = (): number => header?.offsetHeight ?? 64;
  const io = new IntersectionObserver(
    ([entry]) => setPastHero(!entry.isIntersecting),
    { rootMargin: `-${headerH()}px 0px 0px 0px`, threshold: 0 },
  );
  io.observe(hero);
}

/* Mobile menu */
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
function setMenu(open: boolean, focusBack = true): void {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute("aria-expanded", String(open));
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) closeBtn?.focus();
  else if (focusBack) openBtn.focus();
}
openBtn?.addEventListener("click", () => setMenu(true));
closeBtn?.addEventListener("click", () => setMenu(false));
menu?.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) =>
  a.addEventListener("click", () => setMenu(false, false)),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu && !menu.hidden) setMenu(false);
});
menu?.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const items = Array.from(menu.querySelectorAll<HTMLElement>("a[href], button, [tabindex='0']"));
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.querySelector(":focus") === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.querySelector(":focus") === last) { e.preventDefault(); first.focus(); }
});

/* «Траса»: current block + dot position + tone of the field under it */
if (traceNav && "IntersectionObserver" in window) {
  const links = Array.from(traceNav.querySelectorAll<HTMLAnchorElement>("[data-trace-link]"));
  const dot = traceNav.querySelector<HTMLElement>("[data-trace-dot]");
  const sections = links
    .map((a) => document.getElementById(a.dataset.traceLink ?? ""))
    .filter((s): s is HTMLElement => s !== null);
  const setCurrent = (id: string): void => {
    links.forEach((a) => {
      const on = a.dataset.traceLink === id;
      if (on) {
        a.setAttribute("aria-current", "true");
        if (dot) dot.style.setProperty("--dot-y", `${a.offsetTop + a.offsetHeight / 2 - 4}px`);
      } else a.removeAttribute("aria-current");
    });
    const sec = document.getElementById(id);
    traceNav.dataset.tone = sec?.classList.contains("on-dark") ? "dark" : "light";
  };
  const visible = new Map<string, number>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      let best = "";
      let max = 0;
      visible.forEach((v, k) => { if (v > max) { max = v; best = k; } });
      if (best) setCurrent(best);
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] },
  );
  sections.forEach((s) => io.observe(s));
}

/* Helper «Що з кондиціонером?»: single-open disclosure, arrow keys move between symptoms */
document.querySelectorAll<HTMLElement>("[data-helper]").forEach((root) => {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-symptom]"));
  const select = (btn: HTMLButtonElement, focus = false): void => {
    buttons.forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-expanded", String(on));
      const panel = document.getElementById(b.getAttribute("aria-controls") ?? "");
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle("is-in", on && !reduce.matches);
      }
    });
    if (focus) btn.focus();
  };
  root.classList.add("is-enhanced");
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => select(b));
    b.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % buttons.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + buttons.length) % buttons.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = buttons.length - 1;
      if (next >= 0) { e.preventDefault(); select(buttons[next], true); }
    });
  });
  if (buttons[0]) select(buttons[0]);
});

/* Press feedback (scale .98) for buttons and icon links: class while the pointer is down. */
const pressable = ".btn, .icon-link, .hdr__icon, .helper__btn";
document.addEventListener("pointerdown", (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>(pressable);
  if (!el) return;
  el.classList.add("is-pressed");
  const off = (): void => el.classList.remove("is-pressed");
  el.addEventListener("pointerup", off, { once: true });
  el.addEventListener("pointerleave", off, { once: true });
  el.addEventListener("pointercancel", off, { once: true });
});
