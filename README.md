# ULTRON Orb UI

Interactive 3D holographic orb interface built with **Next.js**, **Three.js**, and **MediaPipe** hand tracking.

- **Live Demo:** [https://gtirth26.github.io/ultron-orb-ui/](https://gtirth26.github.io/ultron-orb-ui/)
- **Source:** [https://github.com/GTirth26/ultron-orb-ui](https://github.com/GTirth26/ultron-orb-ui)

## Upstream Attribution

This repository is an adapted, hardened, and deployed fork of the open-source **ULTRON Orb UI** originally created by **Sagar Tamang** ([project write-up](https://sagartamang.com/projects/ultron) · [@sagar_builds](https://x.com/sagar_builds/status/2077277583646101921)).

### Modifications in This Repository
- Restructured layout into `frontend/`, `backend/`, and `other/` for consistency across portfolio repositories.
- Configured static export for GitHub Pages deployment via GitHub Actions.
- Disabled production browser source maps (`productionBrowserSourceMaps: false`).
- Added automated production artifact hardening in the deployment workflow.
- Updated npm dependencies (`npm audit fix` resolved known vulnerabilities to `0` at last check).
- Added [SECURITY.md](SECURITY.md) and `.github/dependabot.yml`.

## Tech Stack

- **Framework:** Next.js 16.2, React 19.2, TypeScript 5
- **3D & Vision:** Three.js 0.185, `@mediapipe/tasks-vision` 0.10
- **Hosting & CI/CD:** GitHub Pages via GitHub Actions

## Repository Structure

```text
ultron-orb-ui/
├── frontend/               # Next.js + Three.js + MediaPipe application
├── backend/                # Placeholder / notes for future backend integration
├── other/docs/             # Screenshot and reference docs
├── .github/
│   ├── dependabot.yml      # Weekly npm dependency updates
│   └── workflows/          # GitHub Pages build, harden & deploy
└── LICENSE                 # MIT License
```

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
cd frontend
npm run build
```

## Controls

### Mouse / Touch
| Input | Action |
| --- | --- |
| Drag | Spin the orb |
| Scroll / pinch | Zoom in & out |

### Hand Gestures (Webcam)
Click **GESTURES OFF** (or press `G`) and allow camera access:
| Gesture | Action |
| --- | --- |
| Pinch (thumb + index) one hand and move | Spin the orb |
| Pinch with both hands, spread / bring together | Zoom in / out |

> Camera processing runs locally in the browser via MediaPipe; no video frames are uploaded to a server.

## Known Limitations

- Requires a webcam and WebGL-capable browser for gesture controls.
- Static deployment only (no live voice/Android backend included in this repository).

## License

Licensed under the [MIT License](LICENSE).
