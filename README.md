# Oryven Website & Read-Only Live Demo

Lightweight static showcase website and interactive **read-only demo** for [Oryven](https://github.com/imLolloTv/oryven).

## Features
- **Cinematic Landing Page (`/`)** with IT/EN language toggle, feature overview, and 60-second Docker self-host quickstart.
- **Interactive Read-Only Demo (`/demo`)** replicating the Oryven experience (Home with 52-week Heatmap, Library Grid/List/Table, Movie/TV Detail with Split CTA & Episodes, Collections, Calendar, Statistics, and `Ctrl+K` Command Palette) using zero backend and ultra-lightweight in-memory demo data.

## Development & Build
```bash
bun install
bun run dev
bun run build
```

## Deploy (Docker / Portainer / GHCR)
Pre-built multi-arch (`linux/amd64`, `linux/arm64`) Docker image:
```bash
docker pull ghcr.io/imlollotv/oryven-website:latest
docker compose up -d
```

## AI Disclosure

This project was designed, developed, and documented with the assistance of **Artificial Intelligence (AI)** tools, under human direction, review, and curation. Contributions, audits, and improvements from the community are always welcome!
