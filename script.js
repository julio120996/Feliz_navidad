document.getElementById("abrir").onclick = function () {
  document.getElementById("carta").hidden = false;
  document.getElementById("intro").hidden = true;
  this.hidden = true;
};
for (let i = 0; i < 40; i++) {
  const c = document.createElement("span");
  c.className = "copo";
  c.textContent = "❄";
  c.style.cssText = `left:${Math.random() * 100}vw;font-size:${8 + Math.random() * 12}px;opacity:${0.3 + Math.random() * 0.6};animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 15}s`;
  document.body.appendChild(c);
}
