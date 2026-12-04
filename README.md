# Red X for Dead

A Foundry VTT (v13) module that replaces the skull used for the **Dead** status with a
Roll20-style red X painted across the whole token. Dead is always shown as a full-token overlay.

## Install

In Foundry (or the Forge Bazaar → *Install from manifest*), use this manifest URL:

```
https://github.com/inknos/foundryvtt-red-x-dead/releases/latest/download/module.json
```

Then enable **Red X for Dead** in *Game Settings → Manage Modules*.

Tokens that were already dead keep the old icon until Dead is toggled off and on.

## Customise

Edit `red-x.svg`: `opacity` sets transparency, `stroke-width` sets thickness.

## Releasing

Create a GitHub release with a tag like `v1.4.0`. A workflow stamps that version into
`module.json`, builds `red-x-dead.zip` and attaches both to the release.

## License

GPL-3.0
