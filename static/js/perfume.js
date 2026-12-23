document.addEventListener("DOMContentLoaded", () => {
    const siteHeader = document.getElementById("siteHeader");
    const heroVisual = document.getElementById("heroVisual");
    const cartTrigger = document.getElementById("cartTrigger");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartDrawer = document.getElementById("cartDrawer");
    const drawerClose = document.getElementById("drawerClose");
    const browseBtn = document.getElementById("browseBtn");
    const cartItemsEl = document.getElementById("cartItems");
    const cartEmptyEl = document.getElementById("cartEmpty");
    const cartBadge = document.getElementById("cartBadge");
    const drawerCount = document.getElementById("drawerCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const demoToast = document.getElementById("demoToast");

    let cart = [];
    let toastTimer;

    const formatINR = (num) => "₹" + Number(num).toLocaleString("en-IN");

    const showToast = (msg) => {
        if (!demoToast) return;
        demoToast.textContent = msg;
        demoToast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => demoToast.classList.remove("show"), 2600);
    };

    const bumpBadge = () => {
        if (!cartBadge) return;
        cartBadge.classList.remove("bump");
        void cartBadge.offsetWidth;
        cartBadge.classList.add("bump");
    };

    // Header scroll glass transition & subtle hero parallax
    const handleScroll = () => {
        const y = window.scrollY;
        if (siteHeader) siteHeader.classList.toggle("scrolled", y > 40);
        if (heroVisual && window.innerWidth > 960) {
            heroVisual.style.transform = `translate3d(0, ${Math.min(y * 0.14, 70)}px, 0)`;
        }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Subtle 3D tilt on hero glass frame (desktop mousemove)
    const heroFrame = document.querySelector(".hero-glass-frame");
    if (heroFrame && window.matchMedia("(pointer: fine)").matches) {
        heroFrame.addEventListener("mousemove", (e) => {
            const rect = heroFrame.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            heroFrame.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
        });
        heroFrame.addEventListener("mouseleave", () => {
            heroFrame.style.transform = "";
            heroFrame.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
        });
        heroFrame.addEventListener("mouseenter", () => {
            heroFrame.style.transition = "transform 0.15s ease-out";
        });
    }

    // Staggered scroll reveals
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add("visible");
                        }, (i % 3) * 80);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );
        reveals.forEach((el) => observer.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }

    // Drawer open / close
    const openDrawer = () => {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeDrawer = () => {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    cartTrigger?.addEventListener("click", openDrawer);
    drawerClose?.addEventListener("click", closeDrawer);
    cartOverlay?.addEventListener("click", closeDrawer);
    browseBtn?.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && cartDrawer.classList.contains("open")) {
            closeDrawer();
        }
    });

    // Render cart UI with real product thumbnails
    const renderCart = () => {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        cartBadge.textContent = String(totalQty);
        drawerCount.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
        cartSubtotal.textContent = formatINR(subtotal);

        cartItemsEl.querySelectorAll(".cart-item").forEach((node) => node.remove());

        if (cart.length === 0) {
            cartEmptyEl.style.display = "block";
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = "0.5";
            return;
        }

        cartEmptyEl.style.display = "none";
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = "1";

        cart.forEach((item) => {
            const row = document.createElement("div");
            row.className = "cart-item";
            row.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="ci-thumb-img">
                <div>
                    <div class="ci-top">
                        <span class="ci-name">${item.name}</span>
                        <span>${formatINR(item.price * item.qty)}</span>
                    </div>
                    <div class="ci-size">${item.size} · Extrait de Parfum</div>
                    <div class="ci-controls">
                        <div class="qty-box">
                            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                            <span class="qty-val">${item.qty}</span>
                            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
                        </div>
                        <button type="button" class="ci-remove" data-action="remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
            cartItemsEl.appendChild(row);
        });
    };

    // Add to Cart buttons
    document.querySelectorAll(".quick-add").forEach((btn) => {
        btn.addEventListener("click", () => {
            const { id, name, size, price, img } = btn.dataset;
            const existing = cart.find((item) => item.id === id);

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    id,
                    name,
                    size,
                    price: Number(price),
                    img,
                    qty: 1
                });
            }

            renderCart();
            bumpBadge();
            showToast(`Added ${name} to your bag`);
            openDrawer();
        });
    });

    // Quantity & Remove delegation
    cartItemsEl.addEventListener("click", (e) => {
        const target = e.target.closest("button[data-action]");
        if (!target) return;

        const { action, id } = target.dataset;
        const idx = cart.findIndex((item) => item.id === id);
        if (idx === -1) return;

        if (action === "inc") {
            cart[idx].qty += 1;
        } else if (action === "dec") {
            cart[idx].qty -= 1;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === "remove") {
            cart.splice(idx, 1);
        }

        renderCart();
        bumpBadge();
    });

    // Demo Checkout confirmation
    checkoutBtn?.addEventListener("click", () => {
        if (cart.length === 0) return;
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        cart = [];
        renderCart();
        closeDrawer();
        showToast(`Demo order confirmed (${formatINR(total)}) — thank you for exploring AURA NOIR.`);
    });

    renderCart();
});
