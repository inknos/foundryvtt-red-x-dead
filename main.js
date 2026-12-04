const IMG = "modules/red-x-dead/red-x.svg";
let texture = null;

Hooks.once("setup", () => {
  const dead = CONFIG.statusEffects.find(e => e.id === "dead");
  if (dead) { dead.img = IMG; dead.icon = IMG; }

  try {
    const cond = globalThis.pf1?.registry?.conditions?.get?.("dead");
    if (cond) { cond.texture = IMG; if ("img" in cond) cond.img = IMG; }
  } catch (e) { console.warn("red-x-dead | could not patch PF1 condition", e); }
});

// Don't let Foundry draw its own (smaller) centred overlay; we draw a full-size one below
Hooks.on("preCreateActiveEffect", (effect) => {
  const statuses = effect.statuses ?? new Set(effect._source?.statuses ?? []);
  if (statuses.has("dead")) effect.updateSource({ img: IMG, "flags.core.overlay": false });
});

function isDead(token) {
  return token.document?.hasStatusEffect?.("dead") ?? token.actor?.statuses?.has("dead") ?? false;
}

async function getTexture() {
  if (!texture) {
    const load = foundry.canvas?.loadTexture ?? globalThis.loadTexture;
    texture = await load(IMG);
  }
  return texture;
}

// Paint the X across the whole token, whatever its size
Hooks.on("refreshToken", async (token) => {
  const dead = isDead(token);
  let sprite = token._redXDead;

  if (!dead) {
    if (sprite) sprite.visible = false;
    return;
  }
  if (!sprite || sprite.destroyed) {
    const tex = await getTexture();
    if (!tex || token.destroyed) return;
    sprite = token._redXDead = new PIXI.Sprite(tex);
    sprite.eventMode = "none";
    token.addChild(sprite);
  }
  sprite.position.set(0, 0);
  sprite.width = token.w;
  sprite.height = token.h;
  sprite.visible = true;
});
