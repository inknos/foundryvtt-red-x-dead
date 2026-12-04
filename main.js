const IMG = "modules/red-x-dead/red-x.svg";

Hooks.once("setup", () => {
  const dead = CONFIG.statusEffects.find(e => e.id === "dead");
  if (dead) { dead.img = IMG; dead.icon = IMG; }

  try {
    const cond = globalThis.pf1?.registry?.conditions?.get?.("dead");
    if (cond) { cond.texture = IMG; if ("img" in cond) cond.img = IMG; }
  } catch (e) { console.warn("red-x-dead | could not patch PF1 condition", e); }
});

// Always draw "dead" as the big overlay across the whole token (Roll20 style)
Hooks.on("preCreateActiveEffect", (effect) => {
  const statuses = effect.statuses ?? new Set(effect._source?.statuses ?? []);
  if (statuses.has("dead")) {
    effect.updateSource({ img: IMG, "flags.core.overlay": true });
  }
});
