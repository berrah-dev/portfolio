// ===== À REMPLIR : tes liens (laisse vide pour masquer le bouton) =====
const CFG = {
  github: "",    // ex. "https://github.com/ton-pseudo"
  linkedin: ""   // ex. "https://www.linkedin.com/in/ton-profil"
};
// =====================================================================
document.querySelectorAll("[data-link]").forEach(a => {
  const url = CFG[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
});
document.querySelectorAll("[data-repo]").forEach(a => {
  if (CFG.github) { a.href = CFG.github + "/" + a.dataset.repo; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
});
const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); });
const box = document.querySelector(".lightbox"), big = box.querySelector("img");
document.querySelectorAll(".shots button").forEach(b => b.addEventListener("click", () => {
  const img = b.querySelector("img");
  big.src = img.src; big.alt = img.alt; box.hidden = false; box.querySelector(".close").focus();
}));
const closeBox = () => { box.hidden = true; };
box.addEventListener("click", e => { if (e.target !== big) closeBox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeBox(); });
