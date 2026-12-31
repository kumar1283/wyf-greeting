// Shared helpers and state (load first)

const $ = (id) => document.getElementById(id),
  c = $("c"),
  g = c.getContext("2d");
let at = 0,
  parts = [],
  t = 0;
const still = matchMedia("(prefers-reduced-motion:reduce)");
