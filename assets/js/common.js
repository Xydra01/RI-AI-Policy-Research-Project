/**
 * Shared Navigation, Scroll Reveal & UI Helpers
 */
document.addEventListener("DOMContentLoaded", () => {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";

    // Top desktop/tablet navbar active link (handles both direct links & dropdown sub-items)
    document.querySelectorAll(".navbar-editorial .nav-link, .navbar-editorial .dropdown-item").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentFile) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
            const parentDropdown = link.closest(".dropdown");
            if (parentDropdown) {
                const toggle = parentDropdown.querySelector(".dropdown-toggle");
                if (toggle) toggle.classList.add("active");
            }
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });

    // Inject sticky mobile bottom navigation bar
    injectMobileBottomNav(currentFile);

    // Smooth scroll-triggered fade-in animations
    initScrollReveal();
});

function injectMobileBottomNav(currentFile) {
    if (document.querySelector(".mobile-bottom-nav")) return;

    const nav = document.createElement("nav");
    nav.className = "mobile-bottom-nav d-flex d-lg-none fixed-bottom";
    nav.setAttribute("aria-label", "Mobile Quick Navigation");

    const items = [
        {
            href: "index.html",
            label: "Home",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`
        },
        {
            href: "research.html",
            label: "Findings",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
        },
        {
            href: "cypher.html",
            label: "CYPHER",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/></svg>`
        },
        {
            href: "survey.html",
            label: "Survey",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`
        },
        {
            href: "results.html",
            label: "Results",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`
        }
    ];

    nav.innerHTML = items.map((item) => {
        const isActive = item.href === currentFile ? "active" : "";
        return `<a href="${item.href}" class="mobile-nav-item ${isActive}">${item.icon}<span>${item.label}</span></a>`;
    }).join("");

    document.body.appendChild(nav);
}

function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    if (!targets.length) return;

    const vh = window.innerHeight || document.documentElement.clientHeight;

    // Immediately show elements already in the initial viewport without a fade delay
    const deferred = [];
    targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh) {
            el.classList.remove("reveal-on-scroll");
        } else {
            deferred.push(el);
        }
    });

    if (!deferred.length) return;

    const revealVisible = () => {
        const curVh = window.innerHeight || document.documentElement.clientHeight;
        deferred.forEach((el) => {
            if (el.classList.contains("is-visible")) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= curVh + 40) {
                el.classList.add("is-visible");
            }
        });
    };

    if (!("IntersectionObserver" in window)) {
        deferred.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.02,
        rootMargin: "0px 0px 40px 0px"
    });

    deferred.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
}

function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
