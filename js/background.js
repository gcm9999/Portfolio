const rand = (min, max) => min + Math.random() * (max - min);

// Apple-inspired warm orange colors with good visibility
const COLORS = [
    "rgba(255,159,10,0.30)",
    "rgba(255,140,0,0.24)",
    "rgba(255,200,120,0.20)",
    "rgba(255,230,200,0.16)",
    "rgba(255,180,80,0.26)",
    "rgba(255,120,60,0.20)",
];

/**
 * Ball class - DVD-style bouncing sphere
 * Uses ONLY transform for positioning (no left/top changes)
 */
class Ball {
    constructor(container, i, bounds) {
        this.el = document.createElement("div");
        this.el.className = "blob";
        container.appendChild(this.el);

        // Random radius: 60-190px → diameter 120-380px
        this.r = rand(60, 190);

        // Random starting position (center coordinates)
        this.x = rand(this.r, Math.max(this.r + 1, bounds.w - this.r));
        this.y = rand(this.r, Math.max(this.r + 1, bounds.h - this.r));

        // Slow, visible speed (px/frame at ~60fps → ~15-54 px/s)
        const speed = rand(0.25, 0.9);
        const angle = rand(0, Math.PI * 2);
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        // Mass for collision physics
        this.m = this.r * this.r;

        // Set size and color (static, won't change)
        this.el.style.width = `${this.r * 2}px`;
        this.el.style.height = `${this.r * 2}px`;
        this.el.style.setProperty("--blob-color", COLORS[i % COLORS.length]);
    }

    /**
     * Update position with DVD-style edge bouncing
     */
    step(bounds) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on edges (reflect velocity)
        if (this.x - this.r < 0) {
            this.x = this.r;
            this.vx *= -1;
        }
        if (this.x + this.r > bounds.w) {
            this.x = bounds.w - this.r;
            this.vx *= -1;
        }
        if (this.y - this.r < 0) {
            this.y = this.r;
            this.vy *= -1;
        }
        if (this.y + this.r > bounds.h) {
            this.y = bounds.h - this.r;
            this.vy *= -1;
        }
    }

    /**
     * Render using ONLY transform (no left/top)
     * Position is top-left corner (x-r, y-r)
     */
    render() {
        const tx = this.x - this.r;
        const ty = this.y - this.r;
        this.el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }

    /**
     * Clamp position within bounds (used on resize)
     */
    clampToBounds(bounds) {
        this.x = Math.max(this.r, Math.min(bounds.w - this.r, this.x));
        this.y = Math.max(this.r, Math.min(bounds.h - this.r, this.y));
    }
}

/**
 * DVD-style animated background system
 */
class DvdBackground {
    constructor() {
        // Skip if user prefers reduced motion
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if (reduced) return;

        // Avoid duplicates on hot reload
        const existing = document.getElementById("blob-background");
        if (existing) existing.remove();

        this.bounds = { w: window.innerWidth, h: window.innerHeight };

        // Create container
        this.container = document.createElement("div");
        this.container.id = "blob-background";
        this.container.className = "blob-container";
        document.body.prepend(this.container);

        // Responsive ball count: 5-6 on mobile, 8-12 on desktop
        const isMobile = this.bounds.w < 768;
        const count = isMobile ? Math.floor(rand(5, 7)) : Math.floor(rand(8, 13));

        this.balls = [];

        // Create balls with anti-overlap attempts
        for (let i = 0; i < count; i++) {
            const b = new Ball(this.container, i, this.bounds);

            // Try to avoid initial overlap (not critical)
            let tries = 0;
            while (tries < 80) {
                let ok = true;
                for (const o of this.balls) {
                    const dx = b.x - o.x;
                    const dy = b.y - o.y;
                    const dist2 = dx * dx + dy * dy;
                    const minDist = b.r + o.r + 20;
                    if (dist2 < minDist * minDist) {
                        ok = false;
                        break;
                    }
                }
                if (ok) break;

                // Reposition and try again
                b.x = rand(b.r, Math.max(b.r + 1, this.bounds.w - b.r));
                b.y = rand(b.r, Math.max(b.r + 1, this.bounds.h - b.r));
                tries++;
            }

            this.balls.push(b);
        }

        // Handle window resize
        window.addEventListener("resize", () => {
            this.bounds.w = window.innerWidth;
            this.bounds.h = window.innerHeight;

            // Clamp balls within new bounds
            for (const b of this.balls) {
                b.clampToBounds(this.bounds);
            }
        }, { passive: true });

        // Start animation loop
        requestAnimationFrame(() => this.animate());
    }

    /**
     * Simple elastic collision between two balls
     */
    resolveCollisions() {
        const n = this.balls.length;

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const a = this.balls[i];
                const b = this.balls[j];

                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist2 = dx * dx + dy * dy;
                const minDist = a.r + b.r;

                // Check for collision
                if (dist2 >= minDist * minDist || dist2 === 0) continue;

                const dist = Math.sqrt(dist2);
                const nx = dx / dist; // normal x
                const ny = dy / dist; // normal y

                // Separate overlapping balls
                const overlap = minDist - dist;
                const totalMass = a.m + b.m;
                a.x -= nx * overlap * (b.m / totalMass);
                a.y -= ny * overlap * (b.m / totalMass);
                b.x += nx * overlap * (a.m / totalMass);
                b.y += ny * overlap * (a.m / totalMass);

                // Calculate relative velocity along normal
                const rvx = b.vx - a.vx;
                const rvy = b.vy - a.vy;
                const velAlongNormal = rvx * nx + rvy * ny;

                // Only resolve if moving toward each other
                if (velAlongNormal > 0) continue;

                // Apply impulse (almost perfectly elastic)
                const restitution = 0.98;
                const jImpulse = -(1 + restitution) * velAlongNormal / (1 / a.m + 1 / b.m);

                const ix = jImpulse * nx;
                const iy = jImpulse * ny;

                a.vx -= ix / a.m;
                a.vy -= iy / a.m;
                b.vx += ix / b.m;
                b.vy += iy / b.m;
            }
        }
    }

    /**
     * Animation loop
     */
    animate() {
        // Update positions
        for (const b of this.balls) {
            b.step(this.bounds);
        }

        // Handle collisions (2 passes for stability)
        this.resolveCollisions();
        this.resolveCollisions();

        // Render
        for (const b of this.balls) {
            b.render();
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize on DOM ready
(() => {
    const init = () => new DvdBackground();
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
