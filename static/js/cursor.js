(() => {
    // Only enable on desktop fine-pointer devices (never touch/mobile)
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!finePointer.matches) return;

    const initCursor = () => {
        if (document.body.dataset.cursorInit) return;
        document.body.dataset.cursorInit = "true";

        const glow = document.createElement("div");
        glow.className = "custom-cursor-glow";
        glow.setAttribute("aria-hidden", "true");

        const dot = document.createElement("div");
        dot.className = "custom-cursor-dot";
        dot.setAttribute("aria-hidden", "true");

        const ring = document.createElement("div");
        ring.className = "custom-cursor-ring";
        ring.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.className = "custom-cursor-label";
        ring.appendChild(label);

        document.body.appendChild(glow);
        document.body.appendChild(ring);
        document.body.appendChild(dot);
        document.body.classList.add("has-custom-cursor");

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let ringX = targetX;
        let ringY = targetY;
        let glowX = targetX;
        let glowY = targetY;
        let visible = false;

        const lerp = (start, end, factor) => start + (end - start) * factor;

        const interactiveSelector = "a, button, [role='button'], input, textarea, select, label";
        const cardSelector = "[data-cursor], .bento-card, .product-card";

        const updateHoverState = (el) => {
            if (!el || !el.closest) {
                document.body.classList.remove("cursor-hover", "cursor-card");
                return;
            }

            const card = el.closest(cardSelector);
            const interactive = el.closest(interactiveSelector);

            if (card && !interactive) {
                const text = card.dataset.cursor || "VIEW";
                if (label.textContent !== text) label.textContent = text;
                document.body.classList.add("cursor-card");
                document.body.classList.remove("cursor-hover");
                return;
            }

            if (interactive) {
                document.body.classList.add("cursor-hover");
                document.body.classList.remove("cursor-card");
                return;
            }

            document.body.classList.remove("cursor-hover", "cursor-card");
        };

        document.addEventListener("mousemove", (e) => {
            targetX = e.clientX;
            targetY = e.clientY;

            // Inner dot tracks pointer instantly
            dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

            if (!visible) {
                visible = true;
                ringX = targetX;
                ringY = targetY;
                glowX = targetX;
                glowY = targetY;
                document.body.classList.add("cursor-visible");
            }

            updateHoverState(e.target);
        }, { passive: true });

        document.addEventListener("mousedown", () => {
            document.body.classList.add("cursor-down");
        });

        document.addEventListener("mouseup", () => {
            document.body.classList.remove("cursor-down");
        });

        document.addEventListener("mouseleave", () => {
            visible = false;
            document.body.classList.remove("cursor-visible", "cursor-hover", "cursor-card", "cursor-down");
        });

        document.addEventListener("mouseenter", () => {
            visible = true;
            document.body.classList.add("cursor-visible");
        });

        const animate = () => {
            // Smooth spring-like lerp trailing for outer ring and ambient glow
            ringX = lerp(ringX, targetX, 0.16);
            ringY = lerp(ringY, targetY, 0.16);
            glowX = lerp(glowX, targetX, 0.08);
            glowY = lerp(glowY, targetY, 0.08);

            ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
            glow.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0)`;

            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCursor);
    } else {
        initCursor();
    }
})();
