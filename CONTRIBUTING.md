# Contributing templates

Thanks for helping GDMP creators get started faster!

## A good template

- **Works out of the box.** Someone can copy the folder into `experiences/`, change the `id` and `name`, and play it.
- **Is readable.** Clear script structure and short comments explaining the GDMP API calls you use.
- **Declares only the capabilities it needs** in `manifest.json`.
- **Owns its assets.** Only include art, sounds and levels you have the right to share. Don't use RobTop's branding
  or the "Geometry Dash" wordmark (see the [asset guidelines](https://docs.gdmp.net/publish/asset-guidelines/)).
- **Has branding prompts.** A `brand/prompts.md` with image prompts (or the actual banner/thumbnail/logo).

## How to add one

1. Fork this repo and add a new folder `your-template/`.
2. Include `manifest.json`, `scripts/`, `world/`, a short `README.md`, and `brand/prompts.md`.
3. Add a row to the table in the top-level `README.md`.
4. Open a pull request describing what the template teaches.

## Reporting a problem

Open an issue, or ask in the [GDMP Discord](https://discord.gg/zfraFSuYRh).

By contributing you agree your contribution is licensed under this repository's licence (MIT).
