/**
 * Shared Navigation & UI Helpers
 */
document.addEventListener("DOMContentLoaded", () => {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-editorial .nav-link").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentFile) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
});

function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
