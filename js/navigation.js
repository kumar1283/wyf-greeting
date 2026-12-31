// Page changes, name check, gift opening and replay
function go(n) {
  $("s" + at).hidden = true;
  at = n;
  $("s" + n).hidden = false;
  scrollTo(0, 0);
  if (still.matches) {
    draw();
    deco();
  }
  if (n) for (let i = 0; i < (n === 4 ? 5 : 1); i++) burst();
}
let who = "";
try {
  who = sessionStorage.getItem("wyfName") || "";
} catch (e) {}
$("name").value = who;
let busy = false;
function enter() {
  if (busy) return;
  const v = $("name").value.trim().replace(/\s+/g, " ");
  if (!v) {
    $("err").textContent = "Please enter your name to open your gift ❤️";
    $("name").setAttribute("aria-invalid", "true");
    $("name").focus();
    return;
  }
  busy = true;
  who = v;
  $("name").value = v;
  try {
    sessionStorage.setItem("wyfName", v);
  } catch (e) {}
  $("dear").textContent = "Dear " + v + ",";
  music(true);
  $("gift").hidden = false;
  setTimeout(() => {
    burst();
    burst();
    burst();
  }, 1100);
  setTimeout(() => {
    $("gift").hidden = true;
    busy = false;
    go(1);
  }, 2000);
}
$("name").oninput = () => {
  $("err").textContent = "";
  $("name").removeAttribute("aria-invalid");
};
$("enter").onclick = enter;
$("name").onkeydown = (e) => {
  if (e.key === "Enter") enter();
};
let last = 0;
document.querySelectorAll(".next").forEach(
  (b) =>
    (b.onclick = () => {
      if (Date.now() - last < 900) return;
      last = Date.now();
      go(at + 1);
    }),
);
$("replay").onclick = () => {
  n = 0;
  go(0);
};
