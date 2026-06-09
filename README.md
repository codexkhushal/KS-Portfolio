# 🕹️ Khushal Sharma — Interactive Retro-Game Portfolio

A premium, highly interactive retro game-inspired portfolio website built with **Next.js**, **TypeScript**, and **Framer Motion**. It features a 2.5D top-down game lobby where visitors can navigate a custom 3D cartoon avatar to explore different sections of your professional profile.

---

## 🚀 Key Features

### 1. Interactive 2.5D Game Lobby
* **Weight-Sway Walk Physics**: A full-body 3D cartoon character rendering your custom avatar face in a black suit. Walking sways the sprite side-to-side (`rotate`) and compresses it slightly (`scaleY`) pivot-pointed at the feet, keeping movement feeling organic and grounded.
* **Directional Sprite Swapping**: Dynamic sprite swap depending on movement direction (`front` / `side` / `back`) with smooth 3D `rotateY` flips when turning.
* **Collision Detection & Folders**: Walk onto or click the interactive colored folders to open section windows:
  * 📘 **About Me** (Blue)
  * 📕 **Portfolio** (Red/Green)
  * 📒 **Contact Me** (Yellow)
* **Custom Responsive D-Pad**: A physical retro console D-pad overlay is rendered on mobile viewports for seamless touch controls.
* **Precise Edge Boundaries**: Tracks viewport dimensions dynamically with a `ResizeObserver` to restrict character movement perfectly to the game boundaries on all screen sizes.

### 2. retroOS Browser Window Panels
* **About Me**:
  * **Bio**: Your SDE resume summary showcasing GymNexus SaaS deployment and DSA foundations.
  * **Tech Arsenal**: Interactive tag cloud presenting 19 core languages, frameworks, databases, and tools.
  * **Education & Achievements**: Split-column layout holding certificates, LeetCode solved counts, Chandigarh University B.E. CSE (**7.82 CGPA**), and school details with clickable links.
* **Portfolio Deck**:
  * **Isometric Browser Stack**: A 3D-stacked deck of your projects (GymNexus, CampusKart, TrueWire). Click to cycle cards in depth.
  * **Interactive SaaS Dashboards**: Fully functioning mock dashboard previews containing active state increments, marketplace bidding simulators, and crawler updates.
* **Contact Terminal**:
  * **Profile Hooks**: Social buttons with hover elevations, a contribution grid commit mock-up, and real-time LeetCode status query.
  * **LeetCode API**: Next.js server route querying the LeetCode GraphQL API to pull live solved stats dynamically.
  * **FormSubmit Integration**: Fully functioning AJAX contact form delivering messages straight to your inbox.
  * **Interactive PDF Resume**: Clean printable resume sheet with a confetti celebration launcher trigger.

---

## 🛠️ Tech Stack

* **Framework**: Next.js 16 (App Router, Turbopack, TypeScript)
* **Animation**: Framer Motion (Panel transitions) & CSS Keyframes (Sprite bobbing, revolving loaders)
* **Icons**: Lucide React
* **Styling**: Vanilla CSS with a tailored neo-brutalist theme (thick borders, offset drop-shadows, dot-grid layouts)

---

## 📂 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── api/leetcode/route.ts   # GraphQL API proxy route
│   │   ├── resume/page.tsx         # Printable PDF Resume view
│   │   ├── globals.css             # Main styling & retro keyframes
│   │   ├── layout.tsx              # HTML skeleton & font imports
│   │   └── page.tsx                # Main Home view state controller
│   ├── components/
│   │   ├── content/
│   │   │   ├── AboutView.tsx       # Bio, skills, achievements
│   │   │   ├── ContactView.tsx     # Forms, socials, LeetCode widget
│   │   │   └── PortfolioView.tsx   # Project stack & dashboard mocks
│   │   ├── GameBoard.tsx           # Lobby game loop & collision engine
│   │   ├── GameLoader.tsx          # 3D spinning coin loader & stats
│   │   ├── Navigation.tsx          # Floating submenu controls
│   │   ├── PixelCharacter.tsx      # Chibi sprite & radial floor shadow
│   │   └── PixelFolder.tsx         # Interactive folders & meters
│   └── hooks/
│       └── useKeyboard.ts          # Keyboard listener hook
├── public/                         # Chibi sprites, photos, & SVGs
├── package.json                    # Project dependencies
└── tsconfig.json                   # TypeScript configuration
```

## 🛡️ License
Licensed under the MIT License.
