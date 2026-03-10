## Gameplay Requirements

1. **Maze Layouts**
   - Support at least three distinct maze templates (corner, spiral, open-grid) with clearly defined wall boundaries so that pathfinding algorithms can be validated against predictable corridors.
   - Include configurable tile size (default 32px) and consistent grid snapping to keep physics/simple collision checks reliable.
   - Offer optional dynamic elements (movable walls or one-way passages) to layer in challenge without changing the core layout.

2. **Enemy AI**
   - Implement two enemy behaviors: patterned (follows a deterministic patrol path) and responsive (pursues the player when line-of-sight is established).
   - Both behaviors must share a finite-state machine interface (idle, chase, scatter) to keep event handling and animation transitions consistent.
   - Enable configurable speed multipliers so designers can tune difficulty while keeping chase logic intact.

3. **Scoring & Progression**
   - Base score on collectible pickups and survived time: standard pellets (10 pts), power-ups (50 pts), and chain bonuses for consecutive pickups without taking damage.
   - Display a combo meter that resets on damage or idle frames; combo progress increases the multiplier applied to each pickup.
   - Track player lives (default 3) and trigger a “level complete” state when the maze is cleared of pellets.

## Stack Selection

1. **Rendering**: `PixiJS` for 2D WebGL rendering because it handles sprite batching, animated textures, and layered scenes efficiently while keeping browser compatibility.
2. **Physics/Collision**: `matter-js` for lightweight tile-based collision handling; integrate only the broad-phase checks needed for the maze walls to avoid unnecessary rigid-body complexity.
3. **Audio**: `Howler.js` for cross-platform sound playback, cueing loopable background tracks, and flexible volume controls per asset.
4. **Build & Tooling**: `Vite` (with `esbuild`) to bundle assets quickly, support fast reloads, and output optimized builds for modern browsers.
5. **State & Game Loop**: Use a custom, predictable loop atop `requestAnimationFrame` combined with a small event bus (e.g., lightweight `mitt`) for decoupling input, AI updates, and rendering.

## Performance Targets

1. **Frame Rate**: Maintain a stable 60 FPS on desktop-class browsers and 45 FPS on recent mobile devices; drop frames no more than 1 per 100 frames during complex scenes.
2. **Load Times**: Initial bundle (code + assets) should stay under 1.5MB gzipped to keep first-load LCP under 2 seconds on 4G.
3. **CPU Budget**: Keep each update/render cycle under 8ms on desktop and under 12ms on mobile by batching wall collision checks and minimizing per-entity operations.
4. **Memory**: Limit live sprite textures to the current maze layer plus enemy/player sheets, reusing atlas textures to avoid excessive WebGL uploads.

## Validation & Iteration

- Run lightweight profiling in the browser (Chrome DevTools or equivalent) to ensure draw calls and JS work stay low during stress tests.
- Keep telemetry hooks for FPS/delta monitoring so that future builds can enforce the above targets before milestone builds are shipped.
