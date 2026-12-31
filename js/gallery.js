// Photo gallery and full-screen viewer
const pics = (window.WYF_MEMORIES || []).map(
    (n) => "assets/images/wyf-memories/" + n,
  ),
  lb = $("lb");
let cur = 0,
  x0 = null;
pics.forEach((src, i) => {
  const b = document.createElement("button"),
    m = new Image();
  b.className = "polaroid";
  b.style.setProperty("--r", ((i % 3) - 1) * 2.5 + "deg");
  b.style.animationDelay = i * 0.12 + "s";
  m.src = src;
  m.alt = "WYF memory " + (i + 1);
  b.append(m);
  b.onclick = () => {
    show(i);
    lb.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  $("gallery").append(b);
});
function show(i) {
  cur = (i + pics.length) % pics.length;
  $("big").src = pics[cur];
  $("big").alt = "WYF memory " + (cur + 1);
  $("count").textContent = cur + 1 + " / " + pics.length;
}
$("close").onclick = () => lb.close();
$("prev").onclick = () => show(cur - 1);
$("nxt").onclick = () => show(cur + 1);
lb.onclose = () => (document.documentElement.style.overflow = "");
lb.onkeydown = (e) => {
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
};
lb.ontouchstart = (e) =>
  (x0 = e.touches.length === 1 ? e.touches[0].clientX : null);
lb.ontouchend = (e) => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
};
